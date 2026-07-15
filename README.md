# Frontend Vinova Handbook

Tài liệu học tập Frontend cho team Vinova — blog posts về React, Material UI, JSX patterns, và business logic.

Trang live: [frontend-vinova.vercel.app](https://frontend-vinova.vercel.app/)

## Yêu cầu

- Node.js >= 16.14
- Yarn (khuyến nghị — dùng `yarn.lock`)

## Cài đặt

```bash
yarn install
```

## Chạy local

```bash
yarn start
```

Mở trình duyệt tại [http://localhost:3000](http://localhost:3000). Thay đổi trong `docs/` hoặc `blog/` sẽ tự reload.

## Build

```bash
yarn build
```

Output nằm trong thư mục `build/`.

## Cấu trúc thư mục

| Thư mục | Mô tả |
|---------|-------|
| `docs/` | Tài liệu chính (sidebar tự động) |
| `blog/` | Bài viết blog (Material UI, JSX patterns, ...) |
| `src/` | React components, CSS, homepage |
| `static/` | Hình ảnh, favicon, assets tĩnh |

## Thêm bài blog mới

Tạo thư mục `blog/YYYY-MM-DD-ten-bai/` với file `index.md` và frontmatter:

```md
---
title: Tiêu đề bài viết
slug: ten-bai-viet
authors: ten-author
tags: [react, mui]
---
```

## Kiểm tra

```bash
yarn typecheck   # TypeScript check
yarn build       # Build + validate links
```
