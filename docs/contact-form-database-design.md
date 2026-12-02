# 联系表单数据库设计文档

> 对应接口文档：[contact-form-api.md](./contact-form-api.md)
> 适用服务：`04_后端工程`（FastAPI + SQLite）
> 文档版本：v1.0　|　最后更新：2026-12-03

---

## 一、设计目标与选型

| 项目 | 选择 | 说明 |
| --- | --- | --- |
| 数据库 | SQLite 3 | 本地开发零安装，单文件 `data/contact.db`，后续可平滑迁移 MySQL / PostgreSQL |
| ORM | SQLAlchemy 2.0 | 模型定义与查询统一，迁移时只需替换连接串 |
| 字符集 | UTF-8 | 中文留言直接存储，无需转义 |
| 时间存储 | `TEXT`，ISO 8601（+08:00） | 与接口返回格式一致，同偏移量下字符串可直接比较排序 |
| 主键 | 业务 ID（字符串） | 留言 ID 形如 `cm_20261203_8f3a2b`，便于日志与人工排查 |

设计原则：

1. **接口字段与存储字段分离**：数据库保存完整留言与投递信息，接口只暴露 `id / topic / emailStatus / submittedAt / emailSentAt`，避免泄露姓名、邮箱与正文。
2. **邮件异步化**：创建留言只落库并返回 `201`，邮件由后台 worker 发送，发送状态可回写、可重试。
3. **幂等可追溯**：独立幂等键表，24 小时内重复提交不重复建单、不重复发信。
4. **可清理**：按 `submitted_at` 做 90 天保留期清理。

---

## 二、实体关系

```mermaid
erDiagram
    CONTACT_MESSAGES {
        string id PK "cm_YYYYMMDD_6位随机串"
        string name "称呼"
        string email "用户邮箱"
        string topic "主题枚举"
        text note "留言正文"
        string source "来源标识"
        string email_status "queued/sent/failed"
        string submitted_at "提交时间"
        string email_sent_at "发送成功时间"
        int email_attempts "发送尝试次数"
        string next_attempt_at "下次重试时间"
        text last_error "最后一次发送错误"
    }

    IDEMPOTENCY_KEYS {
        string key PK "客户端幂等键"
        string message_id FK "关联留言 ID"
        string expires_at "过期时间"
    }

    CONTACT_MESSAGES ||--o| IDEMPOTENCY_KEYS : "被幂等键引用"
```

> 说明：主题清单是配置项（与前端 `src/data/site.ts` 的 `contactTopics` 对齐），不单独建表，避免多一份需要同步的数据源。

---

## 三、表结构

### 3.1 `contact_messages`：联系留言

```sql
CREATE TABLE contact_messages (
    id               VARCHAR(32)  NOT NULL PRIMARY KEY,
    name             VARCHAR(50)  NOT NULL,
    email            VARCHAR(254) NOT NULL,
    topic            VARCHAR(32)  NOT NULL,
    note             TEXT         NOT NULL,
    source           VARCHAR(64)  NOT NULL,
    email_status     VARCHAR(16)  NOT NULL,
    submitted_at     VARCHAR(32)  NOT NULL,
    email_sent_at    VARCHAR(32),
    email_attempts   INTEGER      NOT NULL,
    next_attempt_at  VARCHAR(32),
    last_error       TEXT
);

CREATE INDEX ix_contact_messages_submitted_at ON contact_messages (submitted_at);
CREATE INDEX ix_contact_messages_email_status ON contact_messages (email_status);
CREATE INDEX ix_contact_messages_topic ON contact_messages (topic);
```

| 字段 | 类型 | 空 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | VARCHAR(32) | 否 | — | 主键，格式 `cm_{YYYYMMDD}_{6位十六进制随机串}` |
| `name` | VARCHAR(50) | 否 | — | 用户称呼，写入前已去除首尾空格 |
| `email` | VARCHAR(254) | 否 | — | 用户邮箱，邮件 `Reply-To` 使用 |
| `topic` | VARCHAR(32) | 否 | — | 主题枚举：`home` / `photo` / `business` / `greeting` / `other` |
| `note` | TEXT | 否 | 空串 | 留言正文，最长 1000 字符，允许换行 |
| `source` | VARCHAR(64) | 否 | `website-contact-form` | 来源标识 |
| `email_status` | VARCHAR(16) | 否 | `queued` | 邮件投递状态：`queued` / `sent` / `failed` |
| `submitted_at` | VARCHAR(32) | 否 | — | 提交时间，ISO 8601，如 `2026-12-03T10:21:33+08:00` |
| `email_sent_at` | VARCHAR(32) | 是 | NULL | 邮件发送成功时间 |
| `email_attempts` | INTEGER | 否 | 0 | 发送尝试次数（含首次与重试） |
| `next_attempt_at` | VARCHAR(32) | 是 | NULL | 下次可发送时间；worker 只处理 `<= 当前时间` 的记录 |
| `last_error` | TEXT | 是 | NULL | 最后一次发送失败原因，最多保留 500 字符 |

索引说明：

- `submitted_at`：90 天保留期清理、按时间排序。
- `email_status`：worker 只扫描 `queued` 状态。
- `topic`：后续按主题统计。

### 3.2 `idempotency_keys`：提交幂等键

```sql
CREATE TABLE idempotency_keys (
    "key"        VARCHAR(255) NOT NULL PRIMARY KEY,
    message_id   VARCHAR(32)  NOT NULL,
    expires_at   VARCHAR(32)  NOT NULL
);

CREATE INDEX ix_idempotency_keys_message_id ON idempotency_keys (message_id);
CREATE INDEX ix_idempotency_keys_expires_at ON idempotency_keys (expires_at);
```

| 字段 | 类型 | 空 | 说明 |
| --- | --- | --- | --- |
| `key` | VARCHAR(255) | 否 | 请求头 `Idempotency-Key` 原值 |
| `message_id` | VARCHAR(32) | 否 | 首次创建成功的留言 ID |
| `expires_at` | VARCHAR(32) | 否 | 首次创建后 24 小时，过期后同一键视为新请求 |

处理逻辑：

1. 请求带 `Idempotency-Key` 时先查表。
2. 命中且未过期 → 直接返回关联留言，`201`，不重复发信。
3. 命中但已过期 → 删除旧键，按新请求处理。
4. 建单成功后写入新键，`expires_at = 当前时间 + 24 小时`。

---

## 四、邮件投递状态流转

```mermaid
stateDiagram-v2
    [*] --> queued: 留言创建成功（next_attempt_at = submitted_at）
    queued --> sent: worker 发送成功，写入 email_sent_at
    queued --> queued: 发送失败，按 30s / 5min / 30min 退避重试
    queued --> failed: 首次 + 3 次重试全部失败
    failed --> sent: 运维手动重发（本期未实现接口，仅保留状态位）
    sent --> [*]
    failed --> [*]
```

重试规则：

| 失败次数 | 处理 |
| --- | --- |
| 第 1 次 | `email_attempts = 1`，`next_attempt_at = now + 30s` |
| 第 2 次 | `email_attempts = 2`，`next_attempt_at = now + 5min` |
| 第 3 次 | `email_attempts = 3`，`next_attempt_at = now + 30min` |
| 第 4 次 | `email_status = failed`，记录 `last_error`，输出错误日志作为运维告警 |

---

## 五、数据保留与清理

- 保留期：`MESSAGE_RETENTION_DAYS`，默认 **90 天**。
- 服务启动时执行一次清理：`DELETE FROM contact_messages WHERE submitted_at < now() - 90 天`。
- 查询接口额外做一次保留期判断，超期记录即使未被删除也返回 `404 MESSAGE_NOT_FOUND`。
- 幂等键不单独清理，命中过期键时删除并按新请求处理。

---

## 六、接口字段映射

| 接口字段 | 数据库字段 | 说明 |
| --- | --- | --- |
| `id` | `contact_messages.id` | 留言 ID |
| `topic` | `contact_messages.topic` | 主题枚举 |
| `emailStatus` | `contact_messages.email_status` | 投递状态 |
| `submittedAt` | `contact_messages.submitted_at` | 提交时间 |
| `emailSentAt` | `contact_messages.email_sent_at` | 发送成功时间，未发送为 `null` |

以下字段**只存库、不出接口**：`name`、`email`、`note`、`source`、`email_attempts`、`next_attempt_at`、`last_error`。

---

## 七、设计取舍

| 取舍 | 原因 |
| --- | --- |
| 时间用字符串而不是 DATETIME | 与接口 ISO 8601 完全一致；所有时间统一 `+08:00`，字符串比较即时间比较 |
| 主题不建表 | 主题是低频配置，直接与前端常量对齐，减少同步成本 |
| 限流不落库 | 限流是单实例本地开发需求，内存滑动窗口足够；多实例部署时应换 Redis |
| 邮件 worker 轮询数据库 | 不引入 Redis / Celery，新手本地即可跑通；生产可替换为消息队列 |
| 未配置 SMTP 时写 `data/outbox/*.eml` | 本地无需邮箱授权码即可看到完整邮件内容，便于联调 |

---

## 八、初始化与演示数据

```bash
cd 04_后端工程
python scripts/seed_data.py          # 建表 + 写入 6 条演示数据
python scripts/seed_data.py --reset  # 清空后重新写入
```

演示数据覆盖：`sent` × 3、`queued` × 1、`failed` × 1、超 90 天记录 × 1（用于验证 `404`）。

具体操作步骤见 [新手操作教程](../../04_后端工程/docs/新手操作教程.md)。
