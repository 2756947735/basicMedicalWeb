# BASIC Medical 上线手册（人话版）

**目标**：把当前 `D:/Intco Web/basicmedical/` 这套代码部署到正式 `basicmedical.com`，**完全照搬 intcodecor 的部署架构**。

---

## 架构（跟 intcodecor 一致）

```
访客
  ↓
Cloudflare DNS
  ↓
Cloudflare Worker (basicmedical-url-router)
  ├─ 命中 410: 返回 410 页面
  ├─ 命中 301: 跳转
  └─ 其他: 转发到 origin.basicmedical.com
                                ↓
                         Next.js 服务器
                         (你已有的源服务器)
```

**关键决策与 intcodecor 保持一致**：
- ✅ Cloudflare Worker 做入口层
- ✅ Next.js 跑在你自己的服务器（不用 Cloudflare Pages）
- ✅ 单独的 `origin.basicmedical.com` 给 Worker 回源用
- ✅ DNS 走 Cloudflare 代理

---

## 为什么这样选？

1. 你现在的 `basicmedical.com` **已经在某台服务器上跑着 Next.js**（nginx + Node）
2. 直接复用那台服务器，不增加运维复杂度
3. 跟 intcodecor 同一套架构，将来运维一个套路

---

## 角色分工

部署需要三种人参与（**你不需要会做，但要知道找谁**）：

| 角色 | 干什么 | 谁 |
|---|---|---|
| **运营方**（你） | 提供账号、确认上线节奏 | Kevin |
| **服务器运维**（IT/SA） | 操作服务器（部署 Next.js、配 nginx、域名解析） | 公司 IT 团队 / 之前搭 basicmedical.com 的人 |
| **Cloudflare 操作** | 注册账号、配 Worker、配 DNS | 你或 IT，5 分钟教程能学会 |

---

# 上线步骤（按顺序）

## 阶段 0：你必须先准备好的东西

### 0.1 找出 basicmedical.com 现在跑在哪

```bash
# 在任意机器上跑
nslookup basicmedical.com
dig basicmedical.com
```

记下：
- 域名注册商（万网/GoDaddy/...）
- 服务器 IP 地址
- 谁有这台服务器的 SSH 权限（**这个人是关键**）

### 0.2 准备账号

| # | 账号 | 怎么搞 |
|---|---|---|
| 1 | **Cloudflare 账号** | https://dash.cloudflare.com/sign-up — 免费 |
| 2 | **GitHub 账号** | https://github.com/signup — 免费 |
| 3 | **域名管理后台密码** | 找当时买 basicmedical.com 的人要 |

---

## 阶段 1：准备代码仓库（你 + 我）

### 1.1 你创建 GitHub 仓库

去 GitHub 新建一个仓库，名字叫 `basicmedical`，私有，**不要勾选 README/gitignore**（空仓库）。

创建好之后会得到一个地址：`https://github.com/<你的用户名>/basicmedical.git`

### 1.2 告诉我这个地址

我帮你做：
```bash
cd "D:/Intco Web/basicmedical"
git init
git add .
git commit -m "initial: BASIC Medical website"
git remote add origin https://github.com/<你>/basicmedical.git
git push -u origin main
```

代码就上去了。

---

## 阶段 2：把 Cloudflare Worker 部署上去（你 + 我）

### 2.1 你把 basicmedical.com 加到 Cloudflare（10 分钟）

1. 登录 Cloudflare Dashboard
2. 点 "Add a site" → 填 `basicmedical.com` → 选 Free 套餐
3. Cloudflare 给你两个 nameserver（如 `xxx.ns.cloudflare.com`）
4. 去**域名注册商**控制台改 nameserver 为 Cloudflare 给的
5. 等 5 分钟到 24 小时（实际通常 30 分钟内）

### 2.2 你拿一个 Cloudflare API Token

Dashboard → My Profile → API Tokens → Create Token：
- Template: **Edit Cloudflare Workers**
- Account / Zone: 选 `basicmedical.com`
- 复制 Token（**只显示一次**）→ 安全保存

### 2.3 我帮你部署 Worker

把 Token 给我（私聊），我跑：
```bash
cd "D:/Intco Web/basicmedical/infra/cloudflare-worker"
pnpm install
CLOUDFLARE_API_TOKEN=<你的token> pnpm deploy
```

Worker 部署好后会自动挂在 `basicmedical.com/*` 和 `www.basicmedical.com/*`。

**此时还没接流量** — 因为 DNS 还没切。

---

## 阶段 3：服务器侧（找 IT 做）

这一步**你做不了**，需要 SSH 进当前 basicmedical.com 服务器的人配合。

### 3.1 IT 要做的事

发一份这样的需求给 IT：

> Hi，basicmedical.com 网站要换新代码，麻烦帮我做以下几件事：
>
> 1. 在当前服务器上 `git clone https://github.com/<我>/basicmedical.git /var/www/basicmedical-new`
> 2. `cd /var/www/basicmedical-new/web && pnpm install && pnpm build`
> 3. 用 pm2/systemd 把 `pnpm start` 跑在 3000 端口（替换现在跑的旧版本）
> 4. 在 nginx 加一个新的 `server_name`：`origin.basicmedical.com`，指向 `localhost:3000`，**只接受来自 Cloudflare 回源的请求**（参考 [Cloudflare IP 列表](https://www.cloudflare.com/ips/)）
> 5. 给 `origin.basicmedical.com` 申请 SSL 证书（Let's Encrypt 免费）
> 6. 完成后告诉我能 `curl https://origin.basicmedical.com/` 返回 200

如果 IT 不会做 #4，**简化版**：
> 让 origin.basicmedical.com 也对公网开放，用 Cloudflare 的 Authenticated Origin Pulls 做来源验证

### 3.2 你做的事

去 Cloudflare DNS 控制台加一条记录：
- 类型：`A`
- 名字：`origin`
- IPv4：服务器 IP（IT 给你）
- Proxy status：**DNS only**（灰色云朵，**不要红色**）

这条记录的作用：让 Worker 能直接连到服务器。

---

## 阶段 4：DNS 切换上线（你点一下，最关键的一步）

### 4.1 准备 DNS 记录

去 Cloudflare DNS 控制台确认有这三条：

| 类型 | 名字 | 值 | Proxy |
|---|---|---|---|
| A | `@` | 服务器 IP | 🟠 Proxied |
| CNAME | `www` | `basicmedical.com` | 🟠 Proxied |
| A | `origin` | 服务器 IP | ⚪ DNS only |

### 4.2 切 DNS

**这一步以后，全网用户立刻看到新网站**。

如果你之前 0.2 步已经把 nameserver 改到 Cloudflare 了，**新 DNS 记录已经生效，无需额外操作**。

否则现在去域名注册商把 nameserver 改成 Cloudflare 给你的（5 分钟到 24 小时生效）。

### 4.3 立即冒烟测试

```bash
curl -I https://basicmedical.com/
curl -I https://basicmedical.com/zh
curl -I https://basicmedical.com/zh/products/basic-glove
```

每条都应该返回 `HTTP/2 200`。响应头里能看到 `x-basicmedical-edge-route: pass-through`（说明 Worker 在工作）。

---

## 阶段 5：上线后（不阻塞，慢慢做）

| 时间 | 做什么 |
|---|---|
| 当天 | 提交 sitemap 到 [Google Search Console](https://search.google.com/search-console) |
| 当天 | 测试联系表单能不能收到邮件 |
| 第 1 周 | 监控 Cloudflare Analytics 看流量正常 |
| 第 1 周 | 接 Sanity（让运营自己改内容） |
| 第 1 月 | 加更多语言 / 真实产品图 / HubSpot 真实表单 |

---

## 出问题了怎么办

### 回滚方案 A：移除 Worker（最快）
如果上线后页面挂了：
- Cloudflare → Workers & Pages → `basicmedical-url-router` → Triggers → 删除路由
- 5 秒生效，流量直接到源站，绕过 Worker
- 这一步**不会丢数据**，只是临时脱掉边缘层

### 回滚方案 B：DNS 改 DNS only
如果整个 Cloudflare 出问题：
- DNS 记录里 `@` 和 `www` 的橙色云朵改成灰色 DNS only
- 流量直接打到服务器，不走 Cloudflare

### 回滚方案 C：换回旧代码
如果代码本身有问题：
- 让 IT 切回 `/var/www/basicmedical-old`
- 重启 pm2

---

## 5 个常见问题

### Q1：我没有自己的服务器怎么办？
两个选择：
- **租一台 VPS**（阿里云/腾讯云/Vultr，每月 ~$5-20）
- **用 Cloudflare Pages**（免费，但与 intcodecor 架构不同——不能继续用 Worker 同样的方式）

### Q2：我不会 SSH / pm2 / nginx 怎么办？
找运维。**这不是程序员该做的事，需要专业 SA**。如果公司没有，可以临时雇佣或外包，几百到几千块。

### Q3：现在 basicmedical.com 还在跑老代码，我要先停吗？
**不用**。新部署用 origin.basicmedical.com 这个新主机名 + 新端口，跟老的并存。完全准备好之后才切 DNS。

### Q4：上线之后能改吗？
能。任何代码改动：
1. 本地改完
2. `git push`
3. SSH 进服务器 `git pull && pnpm build && pm2 reload basicmedical`
4. 30 秒后线上生效

可以让 IT 写个 GitHub Actions 自动化，每次 push 自动部署。

### Q5：花多少钱？
- Cloudflare：免费
- 域名：你已经有
- GitHub：免费
- 服务器：你已经有
- **额外开销：0**

---

## 我能立刻帮你做的（不用等账号）

- ✅ Cloudflare Worker 代码已经写好（[infra/cloudflare-worker/](../infra/cloudflare-worker/)）
- ✅ 部署脚本已经写好（[infra/cloudflare-worker/package.json](../infra/cloudflare-worker/package.json)）
- ✅ 本地 nginx 测试配置（[infra/nginx/local.nginx.conf](../infra/nginx/local.nginx.conf)）
- ✅ Worker 规则生成脚本（[scripts/build-worker-rules.mjs](../scripts/build-worker-rules.mjs)）
- ✅ 本手册（你正在读）

## 你必须自己做的（无法代劳）

1. 注册 Cloudflare 账号
2. 创建 GitHub 仓库
3. 改域名 nameserver
4. 找 IT 做服务器侧操作
5. 在 Cloudflare 控制台点几个按钮（5-10 次点击，全程跟着这份文档）

---

## 下一步

**最简单**：把以下 4 件事告诉我，我开始帮你做能做的部分：

1. 你 GitHub 用户名（或仓库 URL）
2. 你 IT 团队 / 服务器管理员的联系方式
3. 你预计什么时候上线（明天？下周？）
4. 是否有指定的上线时间窗口（避免业务高峰期）
