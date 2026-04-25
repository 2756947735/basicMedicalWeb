# 项目迁移手册

> 当你换电脑、交接同事、或把项目移交给公司时，照这份手册来。
>
> **最后更新：2026-04-25**（如有云服务后台 ID 变动请同步更新）

## 1. 快速参考：所有云服务 + ID

| 服务 | 用途 | ID / Portal | 当前账号 | 后台 URL |
|------|------|-------------|---------|---------|
| **GitHub** | 代码仓库 | `2756947735/basicmedical` | GitHub 账号 `2756947735` | https://github.com/2756947735/basicmedical |
| **Vercel** | 部署 + CDN | Project: `basicmedical`<br/>Team: `2756947735-2196's projects`（Hobby 免费版） | 同上 | https://vercel.com/2756947735-2196s-projects/basicmedical |
| **Sanity CMS** | 内容管理 | Project ID: `oe2ukiu0`<br/>Dataset: `production` | Sanity 账号 | https://www.sanity.io/manage/personal/project/oe2ukiu0 |
| **Google Analytics 4** | 流量分析 | Measurement ID: `G-765NWHXRN8` | Google 账号 `intcoclaude002@gmail.com` | https://analytics.google.com |
| **PostHog** | 行为分析 / Session Replay | Project ID: `393833`<br/>API Key: `phc_uvqdZBA5vFizQuDXD8fz4KWxHcKLQfp3Uccvvyy3rjAA`<br/>Region: US Cloud | 同上 Google | https://us.posthog.com/project/393833 |
| **HubSpot** | CRM / 表单 / 聊天 | Portal ID: `245996233`（NA2 数据中心）<br/>Form GUID: `279ceea0-f5b7-4c32-bd6f-f952530df2a0` | 同上 Google | https://app-na2.hubspot.com/contacts/245996233 |

---

## 2. 哪些在你电脑上，哪些在云上

### 在你电脑上（迁移时要带走的）

- **代码工作副本** —— 已推 GitHub，新机器 `git clone` 即可拿回
- **`web/.env.local`** ⚠️ —— 含 `SANITY_API_TOKEN`（Sanity 的写权限 token）。**没在 git 里**（合规），丢了要重新生成
- **浏览器登录态** —— Vercel / Sanity / HubSpot / PostHog / GA 各家的 cookie

### 在云上（电脑无关，迁移免操心）

- ✅ Vercel 部署、域名、环境变量配置
- ✅ Sanity 全部内容数据 + Schema
- ✅ HubSpot 联系人、聊天记录、表单数据、Workflow
- ✅ GA4 历史流量数据
- ✅ PostHog 事件流、录屏、Web Analytics
- ✅ 上传到 Sanity 的所有图片（产品图、新闻封面、工厂照片、创始人头像）

---

## 3. 场景 A：换电脑（你自己换机）

最简单的迁移路径，**不用碰任何云服务**。

```bash
# 在新电脑上：
git clone https://github.com/2756947735/basicmedical.git
cd basicmedical/web

# 把旧电脑的 web/.env.local 复制过来（用 1Password / Bitwarden / U 盘）
# 文件里至少要有：
#   NEXT_PUBLIC_SANITY_PROJECT_ID=oe2ukiu0
#   NEXT_PUBLIC_SANITY_DATASET=production
#   SANITY_API_TOKEN=<从旧电脑或 Sanity 后台拿>
# 其他变量都有代码默认值，可以不填

# 安装依赖
pnpm install

# 跑起来
pnpm dev   # → http://localhost:3000
```

如果旧电脑彻底丢了 `.env.local`：
- 去 Sanity 后台 → API → Tokens → 重新生成一个 Editor 权限 token
- 其他 ID（GA / PostHog / HubSpot）代码里有硬编码默认值，本地开发不需要

**预计时间：5 分钟。**

---

## 4. 场景 B：交接给同事

### Step 1：代码层

如果 GitHub repo 是 public：同事直接 `git clone` 即可。

如果是 private 或想让同事也能 push：
1. GitHub → repo Settings → Collaborators → Add people → 输入 TA 的 GitHub 用户名

### Step 2：环境变量（这一步最关键）

把 `web/.env.local` **加密**发给同事。**永远不要走**：邮件、微信、Slack、Teams 普通频道。

推荐方式：
- **1Password / Bitwarden** 共享条目
- **公司密码管理工具**（如有）
- **退而求其次**：让同事用自己的 Sanity 账号生成新 token（见 Step 3）

### Step 3：云服务全部加新人

每个后台都要邀请一遍。一次性做完省得忘：

| 服务 | 邀请路径 |
|------|---------|
| Vercel | Project → Settings → Members → Invite Member（Hobby 免费版仅支持单人；要协作必须升 Pro） |
| Sanity | https://www.sanity.io/manage/personal/project/oe2ukiu0 → Members → Invite |
| HubSpot | Settings → Users & Teams → Create user → 角色给 Super Admin |
| GA4 | Admin → Property access management → Add user |
| PostHog | Settings → Members → Invite member |
| GitHub | repo Settings → Collaborators → Add |

### Step 4：把这份 `migration.md` 给 TA 看

TA 跟着场景 A 的步骤把开发环境跑起来。

**预计时间：1 小时**（主要花在挨个云服务后台加人）。

---

## 5. 场景 C：彻底交给公司（你完全脱手）

最复杂，因为涉及**所有权转移**而不是简单加人。

### 准备工作

公司端先准备一个**专用邮箱**（如 `web-ops@intco.com`、`marketing@intco.com`），用这个邮箱去注册或登录所有 6 个服务。

### 转移顺序（建议从外到内）

1. **GitHub** —— repo Settings → 滚到底 → "Transfer ownership" → 输入公司组织名
2. **Vercel** —— Project Settings → Advanced → Transfer to Team
   - ⚠️ **注意**：Hobby 免费版**不能转**，要先升 Pro 或让公司用免费账号在 Vercel "Import" 这个 GitHub repo 重新部署（环境变量手动复制过去）
3. **Sanity** —— 邀请公司账号为 admin → 公司账号 Owner 化 → 你降级或退出
4. **HubSpot** —— Settings → Users → 邀请公司账号为 Super Admin → 公司账号去 Settings → Account Defaults 改 Owner → 你 Remove
5. **GA4** —— Property → Access Management → 加公司账号为 admin → 把你自己 access 改成 viewer 或删除
6. **PostHog** —— Settings → Organization → Members → 升公司账号为 admin → 你 Leave

### 域名所有权

如果以后接入 `basicmedical.com`：DNS 解析记录在 Cloudflare（README 里写的），那边的所有权也要一并转。

**预计时间：2-4 小时**（含等待邮件确认、身份验证之类）。

---

## 6. 代码里硬编码的"魔术值"清单

如果以后**新人**改了某个云服务的 ID（比如换 HubSpot portal、换 GA property），下面这些地方都要同步改：

| 文件 | 行 | 当前值 |
|------|---|-------|
| `web/app/layout.tsx` | `gaId` 默认值 | `G-765NWHXRN8` |
| `web/app/layout.tsx` | `hubspotPortalId` 默认值 | `245996233` |
| `web/app/layout.tsx` | `hubspotScriptHost` 默认值 | `js-na2.hs-scripts.com` |
| `web/app/layout.tsx` | `posthogKey` 默认值 | `phc_uvqdZBA5...` |
| `web/components/contact/ContactForm.tsx` | `portalId`、`formId` 默认值 | 同上 + `279ceea0...` |
| `web/components/lead/LeadPopup.tsx` | `portalId`、`formId` 默认值 | 同上 |
| `web/.env.example` | 所有 `NEXT_PUBLIC_*` 占位值 | — |
| `web/scripts/upload-images-to-sanity.mjs` | `PROJECT_ID` 默认值 | `oe2ukiu0` |
| `web/scripts/migrate-to-sanity.mjs` | `PROJECT_ID` 默认值 | `oe2ukiu0` |
| `web/lib/seo/jsonld.ts` | `SITE_URL` 常量 | `https://www.basicmedical.com` |
| `web/lib/sanity/client.ts` | Sanity client 初始化 | 读 env，无硬编码 |

**最佳实践**：这些值理想情况下**只在 Vercel 环境变量**里配，代码不放硬编码。我们目前留了硬编码 fallback 是为了 dev 方便（不用每个新人都配 env）。如果迁移后 ID 真换了，把硬编码也清掉。

---

## 7. Vercel 环境变量（线上部署用）

Vercel 项目里手动配置了哪些 env？查看：

```
Vercel Dashboard → 项目 → Settings → Environment Variables
```

理论上**应该**有这些（如果当前部署没配，说明用的是代码里的硬编码 fallback）：

```
NEXT_PUBLIC_SANITY_PROJECT_ID=oe2ukiu0
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=<只在 Vercel 后台填，绝不进 git>
NEXT_PUBLIC_GA_ID=G-765NWHXRN8
NEXT_PUBLIC_POSTHOG_KEY=phc_uvqdZBA5...
NEXT_PUBLIC_POSTHOG_HOST=/ingest
NEXT_PUBLIC_POSTHOG_UI_HOST=https://us.posthog.com
NEXT_PUBLIC_HUBSPOT_PORTAL_ID=245996233
NEXT_PUBLIC_HUBSPOT_SCRIPT_HOST=js-na2.hs-scripts.com
NEXT_PUBLIC_HUBSPOT_CONTACT_FORM_ID=279ceea0-f5b7-4c32-bd6f-f952530df2a0
```

⚠️ **`SANITY_API_TOKEN` 是**唯一不能进代码的写权限 token，只能放 Vercel env。如果迁 Vercel project，记得手动复制。

---

## 8. 域名迁移（接入 basicmedical.com 时）

当前生产域名：`basicmedical.vercel.app`（Vercel 默认）。

接入真实域名 `basicmedical.com`：

1. **Cloudflare DNS** 控制台加一条 CNAME：
   ```
   basicmedical.com  CNAME  cname.vercel-dns.com
   www.basicmedical.com  CNAME  cname.vercel-dns.com
   ```
2. **Vercel** → 项目 → Settings → Domains → Add Domain → 输入 `basicmedical.com`
3. Vercel 自动验证 DNS、签 SSL 证书（约 2-10 分钟）
4. 改完后回这个文档第 1 节，把 URL 换成 `basicmedical.com`

---

## 9. 数据备份建议（不属于迁移但相关）

- **Sanity 内容**：定期 `pnpm sanity dataset export production backup-YYYY-MM-DD.tar.gz` 拉本地备份
- **HubSpot 联系人**：Settings → Account Setup → Data Management → Export Contacts
- **PostHog 事件**：免费版无导出，想要的话升 Scale plan
- **GA4 数据**：可以接 BigQuery 自动导出（GA4 免费层支持）

---

## 10. 紧急情况联系方式

> （留空，以后填上各服务 support 邮箱、公司内部联系人等）

| 服务 | Support / 内部联系人 |
|------|---------------------|
| Vercel | https://vercel.com/help |
| Sanity | https://www.sanity.io/help |
| HubSpot | https://help.hubspot.com |
| PostHog | https://posthog.com/questions |

---

## 修改记录

| 日期 | 改动 | 改的人 |
|------|------|-------|
| 2026-04-25 | 初版 | Claude |
