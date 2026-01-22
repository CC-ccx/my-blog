# My Blog MVP

一个可部署的个人网站 MVP，包含博客（MDX）、评论、日历与简易管理页。

## 技术栈

- Next.js (App Router) + TypeScript + TailwindCSS
- MDX（读取本地文件生成路由）
- PostgreSQL + Prisma
- 部署：Vercel

## Node 版本

建议使用 Node.js 20 LTS。

## 本地启动

1) 安装依赖

```bash
pnpm install
```

2) 启动数据库（Postgres）

```bash
docker-compose up -d
```

3) 配置环境变量

```bash
cp .env.example .env
```

4) 数据库迁移

```bash
pnpm prisma migrate dev
```

5) 启动开发服务器

```bash
pnpm dev
```

访问：`/` `/blog` `/blog/[slug]` `/calendar` `/admin`

## 目录结构

```
content/blog/      # MDX 博客内容
app/               # Next.js 页面与 API
prisma/schema.prisma
site.config.ts     # 站点配置（名称/作者/导航/社交等）
```

## 站点默认配置

默认值已写入 `site.config.ts`（站点名、作者、导航、社交链接、URL），请按你的信息替换后再部署。

## 新增一篇博客

在 `content/blog/` 新建 `.mdx` 文件，例如：`my-first-post.mdx`

```mdx
---
title: "我的第一篇文章"
date: "2024-03-01"
description: "简单的文章简介。"
draft: false
---

# 标题

正文内容...
```

- `draft: true` 的文章不会出现在列表或线上页面。

## 评论与防垃圾

- POST `/api/comments` 新增评论（匿名、带限流）。
- GET `/api/comments?slug=...` 拉取评论。
- 限流：按 IP 10 分钟最多 5 次。
- 链接限制：内容中最多 2 个 `http(s)` 链接。

## 日历与事件

- GET `/api/events` 拉取事件。
- 管理端通过 `/admin` 增删改事件。

## Admin 管理口令

设置 `ADMIN_TOKEN`，在 `/admin` 页面输入即可管理评论/事件。

写操作需要：

- `x-admin-token` 请求头与 `ADMIN_TOKEN` 一致。
- 同源请求（简单 CSRF 防护）。

## 环境变量

参考 `.env.example`：

- `DATABASE_URL`：Postgres 连接串
- `ADMIN_TOKEN`：管理口令

## 部署到 Vercel

1) 在 Vercel 创建新项目并导入本仓库。
2) 在 Vercel 项目环境变量中配置：
   - `DATABASE_URL`
   - `ADMIN_TOKEN`
3) 选择 Postgres（推荐 Neon 或 Supabase）。
   - Neon：创建数据库后复制连接串。
4) 部署完成后，更新 `site.config.ts` 的 `url` 为正式域名。

## 常用命令

```bash
pnpm dev
pnpm build
pnpm lint
pnpm prisma migrate dev
```

## MVP 留扩展点

- 可扩展评论系统（多级回复、登录、审核）
- 可扩展事件视图（月视图/周视图）
- 可扩展搜索/标签/分类等
