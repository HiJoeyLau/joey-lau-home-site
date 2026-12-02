# 联系表单 RESTful API 文档

> 适用页面：`/contact`（`src/views/ContactFormView.vue`）
> 文档版本：v1.0　|　最后更新：2026-12-03
> 需求背景：用户完成「姓名 → 邮箱 → 主题 → 留言」四步表单后，服务端需要把用户选择的主题和填写内容通过邮件发送到站点所有者邮箱 `hi_joeylau@163.com`。

---

## 一、接口拆分

根据「表单填完 → 发邮件给站点所有者」这一需求，拆分为 3 个 RESTful 接口：

| 方法 | 路径 | 作用 | 是否必需 |
| --- | --- | --- | --- |
| `GET` | `/api/v1/contact-topics` | 获取表单第三步可选的主题列表 | 建议 |
| `POST` | `/api/v1/contact-messages` | 提交联系表单，创建留言并触发通知邮件 | 必需 |
| `GET` | `/api/v1/contact-messages/{messageId}` | 查询留言的邮件投递状态 | 建议 |

设计要点：

- 资源使用**复数名词** `contact-messages`，动作用 HTTP 方法表达，路径全小写、连字符分隔。
- 提交接口只负责「创建留言资源」，邮件是创建成功后触发的副作用，因此不设计成 `/send-email` 这类动词路径。
- 主题选项从接口下发，避免前端 `src/data/site.ts` 中的 `contactTopics` 写死后与服务端校验规则不一致。

---

## 二、通用约定

### 2.1 基础信息

| 项目 | 说明 |
| --- | --- |
| 生产环境 Base URL | `https://api.joeylau.studio/api/v1` |
| 本地开发 Base URL | `http://localhost:8787/api/v1` |
| 协议 | HTTPS（本地开发可为 HTTP） |
| 数据格式 | 请求与响应均为 `application/json; charset=utf-8` |
| 字段命名 | JSON 字段使用 `camelCase` |
| 时间格式 | ISO 8601，带时区偏移，例如 `2026-12-03T10:21:33+08:00` |
| 字符编码 | UTF-8，中文无需额外转义 |
| 版本策略 | 版本号放在路径中（`/api/v1`），不兼容变更升版本 |

### 2.2 通用请求头

| 请求头 | 必需 | 说明 |
| --- | --- | --- |
| `Content-Type` | POST 必需 | 固定为 `application/json` |
| `Accept` | 否 | 建议 `application/json` |
| `Idempotency-Key` | 否 | 幂等键，建议前端在进入第四步时生成 UUID，重复提交时复用 |
| `X-Request-Id` | 否 | 客户端链路追踪 ID，未传时服务端自动生成 |

### 2.3 通用响应结构

成功响应直接返回资源本身或资源集合；错误响应统一使用如下结构：

```json
{
  "code": "VALIDATION_ERROR",
  "message": "请求参数校验失败",
  "details": [
    { "field": "email", "reason": "邮箱格式不正确" }
  ],
  "requestId": "req_9c1e7f0a2b"
}
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `code` | string | 机器可读错误码，见 2.5 |
| `message` | string | 面向开发者的错误描述 |
| `details` | array | 字段级错误列表，非校验类错误可为空数组 |
| `requestId` | string | 本次请求 ID，排查问题时提供给服务端 |

### 2.4 HTTP 状态码

| 状态码 | 场景 |
| --- | --- |
| `200 OK` | 查询成功 |
| `201 Created` | 留言创建成功 |
| `400 Bad Request` | 参数校验失败 |
| `404 Not Found` | 留言 ID 不存在 |
| `415 Unsupported Media Type` | `Content-Type` 不是 `application/json` |
| `429 Too Many Requests` | 触发频率限制 |
| `500 Internal Server Error` | 服务端内部错误 |
| `503 Service Unavailable` | 依赖服务（数据库 / 邮件服务）暂不可用 |

### 2.5 错误码

| `code` | HTTP | 说明 |
| --- | --- | --- |
| `VALIDATION_ERROR` | 400 | 字段缺失、格式错误或超长 |
| `UNSUPPORTED_MEDIA_TYPE` | 415 | 请求体不是 JSON |
| `MESSAGE_NOT_FOUND` | 404 | 留言不存在或已过期清除 |
| `RATE_LIMITED` | 429 | 单 IP 提交过于频繁 |
| `INTERNAL_ERROR` | 500 | 未预期异常 |

### 2.6 频率限制

- 单 IP：`10 次/小时`，滑动窗口计数。
- 响应头返回：`X-RateLimit-Limit`、`X-RateLimit-Remaining`、`X-RateLimit-Reset`（Unix 秒）。
- 超限时返回 `429`，并带 `Retry-After`（秒）。

### 2.7 主题枚举与前端映射

| 前端展示文案 | API 枚举值（`topic`） |
| --- | --- |
| 关于这个家 | `home` |
| 关于照片 | `photo` |
| 商务合作 | `business` |
| 只是打个招呼 | `greeting` |
| 其他 | `other` |

> 当前前端 `contactTopics` 直接存储中文文案，对接时需改为存储枚举值、展示文案由 `GET /contact-topics` 下发或本地映射。

---

## 三、接口一：获取主题选项

### 3.1 基本信息

| 项目 | 内容 |
| --- | --- |
| 方法与路径 | `GET /api/v1/contact-topics` |
| 用途 | 下发联系表单第三步的可选主题 |
| 鉴权 | 无（公开接口） |
| 缓存建议 | `Cache-Control: public, max-age=3600` |

### 3.2 请求参数

无。

### 3.3 响应字段

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `data` | array | 主题列表，顺序即前端展示顺序 |
| `data[].value` | string | 枚举值，提交表单时使用 |
| `data[].label` | string | 展示文案 |

### 3.4 响应示例

`200 OK`

```json
{
  "data": [
    { "value": "home", "label": "关于这个家" },
    { "value": "photo", "label": "关于照片" },
    { "value": "business", "label": "商务合作" },
    { "value": "greeting", "label": "只是打个招呼" },
    { "value": "other", "label": "其他" }
  ]
}
```

### 3.5 业务逻辑

1. 直接读取配置化主题清单（与 `src/data/site.ts` 的 `contactTopics` 保持一一对应）。
2. 按配置顺序返回，前端不做二次排序。
3. 该接口无副作用，可被 CDN 缓存 1 小时。

### 3.6 curl 用例

```bash
curl -s -X GET "https://api.joeylau.studio/api/v1/contact-topics" \
  -H "Accept: application/json"
```

返回：

```json
{"data":[{"value":"home","label":"关于这个家"},{"value":"photo","label":"关于照片"},{"value":"business","label":"商务合作"},{"value":"greeting","label":"只是打个招呼"},{"value":"other","label":"其他"}]}
```

---

## 四、接口二：提交联系表单

### 4.1 基本信息

| 项目 | 内容 |
| --- | --- |
| 方法与路径 | `POST /api/v1/contact-messages` |
| 用途 | 创建一条联系留言，并异步发送通知邮件给站点所有者 |
| 鉴权 | 无（公开接口） |
| 幂等 | 支持 `Idempotency-Key`，有效期 24 小时 |
| 请求体上限 | 16 KB |

### 4.2 请求字段

| 字段 | 类型 | 必需 | 约束 | 说明 |
| --- | --- | --- | --- | --- |
| `name` | string | 是 | 去除首尾空格后 1–50 字符 | 用户称呼 |
| `email` | string | 是 | 合法邮箱，最长 254 字符 | 用户邮箱，作为邮件 `Reply-To` |
| `topic` | string | 是 | 必须是 2.7 中的枚举值之一 | 用户选择的主题 |
| `note` | string | 否 | 最长 1000 字符，允许换行 | 用户留言，可为空字符串或省略 |
| `source` | string | 否 | 最长 64 字符，默认 `website-contact-form` | 来源标识，便于统计 |

前端四步表单与字段对应关系：

| 表单步骤 | 字段 | 前端校验 |
| --- | --- | --- |
| 第 1 步 | `name` | 非空 |
| 第 2 步 | `email` | 正则 `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$` |
| 第 3 步 | `topic` | 必选 |
| 第 4 步 | `note` | 选填 |

> 前端校验仅用于交互提示，服务端必须重新校验全部字段。

### 4.3 请求示例

```json
{
  "name": "阿泽",
  "email": "aze@example.com",
  "topic": "home",
  "note": "很喜欢你家的阳台布置，想问问那把藤椅在哪里买的？\n另外书架的分层高度是多少？",
  "source": "website-contact-form"
}
```

### 4.4 响应字段

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 留言 ID，格式 `cm_{YYYYMMDD}_{6位随机串}` |
| `topic` | string | 主题枚举值 |
| `emailStatus` | string | 邮件投递状态：`queued` / `sent` / `failed` |
| `submittedAt` | string | 提交时间（ISO 8601） |
| `emailSentAt` | string \| null | 邮件发送成功时间，未发送时为 `null` |

响应头：

```http
HTTP/1.1 201 Created
Location: /api/v1/contact-messages/cm_20261203_8f3a2b
Content-Type: application/json; charset=utf-8
```

### 4.5 成功响应示例

`201 Created`

```json
{
  "id": "cm_20261203_8f3a2b",
  "topic": "home",
  "emailStatus": "queued",
  "submittedAt": "2026-12-03T10:21:33+08:00",
  "emailSentAt": null
}
```

### 4.6 失败响应示例

**参数校验失败** `400 Bad Request`

```json
{
  "code": "VALIDATION_ERROR",
  "message": "请求参数校验失败",
  "details": [
    { "field": "email", "reason": "邮箱格式不正确" },
    { "field": "topic", "reason": "主题必须是 home/photo/business/greeting/other 之一" }
  ],
  "requestId": "req_9c1e7f0a2b"
}
```

**频率超限** `429 Too Many Requests`

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 1800
X-RateLimit-Limit: 10
X-RateLimit-Remaining: 0
X-RateLimit-Reset: 1796241033
Content-Type: application/json; charset=utf-8
```

```json
{
  "code": "RATE_LIMITED",
  "message": "提交过于频繁，请稍后再试",
  "details": [],
  "requestId": "req_4a8b2c6d10"
}
```

### 4.7 业务逻辑

1. **入口校验**：校验 `Content-Type`、请求体大小（≤ 16 KB），不合法分别返回 `415` / `400`。
2. **频率限制**：按 IP 做滑动窗口计数，超限返回 `429` 并带 `Retry-After`。
3. **幂等判断**：若请求带 `Idempotency-Key`，24 小时内命中则直接返回首次创建的留言（`201`，响应体相同），不再重复发信。
4. **字段校验**：`name` 去空格后非空且 ≤ 50 字符；`email` 正则校验且 ≤ 254 字符；`topic` 必须命中枚举；`note` ≤ 1000 字符。全部通过后进入下一步。
5. **持久化留言**：生成 `id` 与 `submittedAt`，写入留言表，初始 `emailStatus = queued`。写库失败直接返回 `500`，不发送邮件。
6. **组装邮件**：
   - 收件人：站点所有者 `hi_joeylau@163.com`（从服务端配置读取，不下发到前端）。
   - 邮件主题：`[联系表单] {主题中文名} · {name}`，例如 `[联系表单] 关于这个家 · 阿泽`。
   - 邮件正文：留言编号、提交时间、称呼、用户邮箱、主题中文名、留言全文。
   - `Reply-To` 设为用户 `email`，站长直接点「回复」即可回信。
7. **异步发送**：把发送任务投递到队列，接口立即返回 `201`，不阻塞用户等待 SMTP 结果。
8. **发送结果回写**：发送成功 → `emailStatus = sent`、记录 `emailSentAt`；发送失败 → 指数退避重试 3 次（间隔 30s / 5min / 30min），全部失败后置为 `failed` 并触发运维告警。
9. **前端表现**：收到 `201` 即展示现有完成态「收到了，谢谢，我会在两天内回信」，不依赖 `emailStatus` 的最终值。

邮件正文模板（纯文本）：

```text
收到一条新的联系表单留言

留言编号：cm_20261203_8f3a2b
提交时间：2026-12-03 10:21:33 (Asia/Shanghai)
称呼：阿泽
邮箱：aze@example.com
主题：关于这个家

留言：
很喜欢你家的阳台布置，想问问那把藤椅在哪里买的？
另外书架的分层高度是多少？

---
直接回复此邮件即可联系对方。
```

### 4.8 泳道图

```mermaid
flowchart TB
    subgraph L1["用户 / 前端 ContactFormView"]
        A1["四步表单校验通过"] --> A2["POST /contact-messages<br/>携带 JSON 与 Idempotency-Key"]
        A9["展示完成态<br/>「收到了，两天内回信」"]
    end

    subgraph L2["API 网关"]
        B1["校验 Content-Type / 请求体大小"] --> B2["按 IP 限流"]
        B2 --> B3{"命中 Idempotency-Key？"}
        B3 -- 是 --> B4["返回首次创建的留言 201"]
        B3 -- 否 --> B5["转发至业务服务"]
    end

    subgraph L3["联系留言服务"]
        C1["服务端字段校验<br/>name / email / topic / note"] --> C2{"校验通过？"}
        C2 -- 否 --> C3["400 VALIDATION_ERROR"]
        C2 -- 是 --> C4["生成 id 与 submittedAt<br/>落库 emailStatus=queued"]
        C4 --> C5["组装邮件<br/>收件人=站长邮箱 Reply-To=用户邮箱"]
        C5 --> C6["投递发送任务到队列"]
        C6 --> C7["返回 201 Created"]
    end

    subgraph L4["邮件发送 Worker"]
        D1["从队列取任务"] --> D2["调用 SMTP / 邮件服务发送"]
        D2 --> D3{"发送成功？"}
        D3 -- 是 --> D4["回写 emailStatus=sent<br/>记录 emailSentAt"]
        D3 -- 否 --> D5["指数退避重试 3 次"]
        D5 --> D6{"仍失败？"}
        D6 -- 是 --> D7["回写 emailStatus=failed<br/>触发运维告警"]
    end

    subgraph L5["站长邮箱 hi_joeylau@163.com"]
        E1["收到通知邮件<br/>主题含主题名与称呼"] --> E2["直接回复邮件联系用户"]
    end

    A2 --> B1
    B4 --> A9
    B5 --> C1
    C3 --> A9
    C7 --> A9
    C6 -.-> D1
    D4 -.-> E1
    D7 -.-> E1
```

### 4.9 curl 用例

**用例 1：正常提交**

```bash
curl -s -i -X POST "https://api.joeylau.studio/api/v1/contact-messages" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Idempotency-Key: 6f1d2c3a-8b4e-4f7a-9c21-0d5e6b7a8c90" \
  -d '{
    "name": "阿泽",
    "email": "aze@example.com",
    "topic": "home",
    "note": "很喜欢你家的阳台布置，想问问那把藤椅在哪里买的？"
  }'
```

返回：

```http
HTTP/1.1 201 Created
Location: /api/v1/contact-messages/cm_20261203_8f3a2b
Content-Type: application/json; charset=utf-8
```

```json
{
  "id": "cm_20261203_8f3a2b",
  "topic": "home",
  "emailStatus": "queued",
  "submittedAt": "2026-12-03T10:21:33+08:00",
  "emailSentAt": null
}
```

**用例 2：最简提交（留言选填）**

```bash
curl -s -X POST "https://api.joeylau.studio/api/v1/contact-messages" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "小林",
    "email": "lin@example.com",
    "topic": "greeting"
  }'
```

返回 `201`，`note` 按空字符串处理。

**用例 3：邮箱格式错误**

```bash
curl -s -i -X POST "https://api.joeylau.studio/api/v1/contact-messages" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "阿泽",
    "email": "aze_at_example.com",
    "topic": "home"
  }'
```

返回：

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json; charset=utf-8
```

```json
{
  "code": "VALIDATION_ERROR",
  "message": "请求参数校验失败",
  "details": [
    { "field": "email", "reason": "邮箱格式不正确" }
  ],
  "requestId": "req_9c1e7f0a2b"
}
```

**用例 4：重复提交（幂等）**

复用用例 1 的 `Idempotency-Key` 再发一次，服务端返回同一个 `id`，且不会重复发信：

```bash
curl -s -X POST "https://api.joeylau.studio/api/v1/contact-messages" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 6f1d2c3a-8b4e-4f7a-9c21-0d5e6b7a8c90" \
  -d '{
    "name": "阿泽",
    "email": "aze@example.com",
    "topic": "home",
    "note": "很喜欢你家的阳台布置，想问问那把藤椅在哪里买的？"
  }'
```

**用例 5：触发频率限制**

```bash
for i in $(seq 1 11); do
  curl -s -o /dev/null -w "%{http_code}\n" -X POST "https://api.joeylau.studio/api/v1/contact-messages" \
    -H "Content-Type: application/json" \
    -d '{"name":"压测","email":"test@example.com","topic":"other"}'
done
```

前 10 次返回 `201`，第 11 次返回 `429`。

---

## 五、接口三：查询留言投递状态

### 5.1 基本信息

| 项目 | 内容 |
| --- | --- |
| 方法与路径 | `GET /api/v1/contact-messages/{messageId}` |
| 用途 | 查询某条留言的邮件投递状态，用于前端兜底确认或站长排查 |
| 鉴权 | 无（仅返回状态，不返回留言正文与邮箱） |

### 5.2 路径参数

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `messageId` | string | 是 | 创建留言时返回的 `id`，例如 `cm_20261203_8f3a2b` |

### 5.3 响应字段

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 留言 ID |
| `topic` | string | 主题枚举值 |
| `emailStatus` | string | `queued` / `sent` / `failed` |
| `submittedAt` | string | 提交时间 |
| `emailSentAt` | string \| null | 邮件发送成功时间 |

### 5.4 响应示例

**发送成功** `200 OK`

```json
{
  "id": "cm_20261203_8f3a2b",
  "topic": "home",
  "emailStatus": "sent",
  "submittedAt": "2026-12-03T10:21:33+08:00",
  "emailSentAt": "2026-12-03T10:21:36+08:00"
}
```

**仍在排队** `200 OK`

```json
{
  "id": "cm_20261203_8f3a2b",
  "topic": "home",
  "emailStatus": "queued",
  "submittedAt": "2026-12-03T10:21:33+08:00",
  "emailSentAt": null
}
```

**留言不存在** `404 Not Found`

```json
{
  "code": "MESSAGE_NOT_FOUND",
  "message": "留言不存在或已被清理",
  "details": [],
  "requestId": "req_77d1c0b3e9"
}
```

### 5.5 业务逻辑

1. 按 `messageId` 查询留言记录，不存在返回 `404`。
2. 只返回投递状态类字段，**不返回** `name`、`email`、`note`，避免通过枚举 ID 泄露用户隐私。
3. `emailStatus` 状态流转：

```mermaid
stateDiagram-v2
    [*] --> queued: 留言创建成功
    queued --> sent: 邮件发送成功
    queued --> queued: 发送失败，退避重试
    queued --> failed: 重试 3 次仍失败
    failed --> sent: 运维手动重发成功
    sent --> [*]
    failed --> [*]
```

4. 留言数据保留 90 天，超期清理，之后查询返回 `404`。

### 5.6 curl 用例

**用例 1：查询发送成功**

```bash
curl -s -X GET "https://api.joeylau.studio/api/v1/contact-messages/cm_20261203_8f3a2b" \
  -H "Accept: application/json"
```

返回：

```json
{
  "id": "cm_20261203_8f3a2b",
  "topic": "home",
  "emailStatus": "sent",
  "submittedAt": "2026-12-03T10:21:33+08:00",
  "emailSentAt": "2026-12-03T10:21:36+08:00"
}
```

**用例 2：查询不存在的留言**

```bash
curl -s -i -X GET "https://api.joeylau.studio/api/v1/contact-messages/cm_20261203_000000" \
  -H "Accept: application/json"
```

返回：

```http
HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8
```

```json
{
  "code": "MESSAGE_NOT_FOUND",
  "message": "留言不存在或已被清理",
  "details": [],
  "requestId": "req_77d1c0b3e9"
}
```

---

## 六、接口与前端对接说明

### 6.1 前端改造点

| 位置 | 现状 | 对接后 |
| --- | --- | --- |
| `src/data/site.ts` 的 `contactTopics` | 中文文案数组 | 改为 `{ value, label }` 结构，或由 `GET /contact-topics` 拉取 |
| `src/store/modules/contact.ts` 的 `next` | 最后一步直接 `SUBMIT` | 最后一步调用 `POST /contact-messages`，成功后再 `SUBMIT`，失败保留表单并提示 |
| `ContactFormView.vue` 的 `handleNext` | 同步派发 action | action 内改为异步请求，提交中禁用按钮，防重复点击 |
| 完成态文案 | 固定「收到了」 | 仅在接口返回 `201` 后展示 |

### 6.2 对接时序

```mermaid
sequenceDiagram
    autonumber
    participant U as 用户
    participant V as ContactFormView
    participant S as Vuex contact
    participant A as API

    U->>V: 填完四步并点击「提交」
    V->>S: dispatch('contact/next')
    S->>S: validate() 通过
    S->>A: POST /contact-messages
    alt 201 Created
        A-->>S: id / emailStatus / submittedAt
        S->>V: submitted = true
        V-->>U: 展示「收到了，两天内回信」
    else 400 / 429 / 5xx
        A-->>S: 错误码与错误信息
        S->>V: 保持当前步骤
        V-->>U: 提示「提交失败，请稍后重试」
    end
```