# 开发指南

本文档说明如何进行 SUAT-YSYX 资源中心的开发工作。

## 开发环境要求

- **Node.js**: >= 18.x
- **npm**: >= 9.x
- **Git**: >= 2.x
- **编辑器**: VS Code (推荐)

## 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/SUAT-YSYX/Website.git
cd Website
```

### 2. 安装依赖

```bash
npm install
```

### 3. 启动开发服务器

```bash
# 启动 VitePress 开发服务器
npm run docs:dev
```

访问 `http://localhost:5173` 查看网站。

### 4. 启动后端服务

```bash
# 在另一个终端启动 Express 服务
npm run start
```

后端服务运行在 `http://localhost:3007`。

## 项目结构说明

```
wiki/
├── app.js                     # Express 后端服务
│   ├── API 路由
│   ├── 文件上传处理
│   └── 静态文件服务
├── data/                      # 数据存储
│   └── data.json              # 运行时数据 (公告、文件列表等)
├── dist/                      # VitePress 构建输出
├── docs/                      # VitePress 源文件
│   ├── .vitepress/
│   │   └── config.mts        # VitePress 配置
│   ├── index.md               # 首页
│   ├── files.md               # 文件下载页
│   ├── announcements.md       # 公告页
│   └── ...
├── uploads/                   # 用户上传的文件
├── ecosystem.config.js        # PM2 配置
└── package.json
```

## 前端开发

### VitePress 配置

配置文件位于 `docs/.vitepress/config.mts`:

```typescript
import { defineConfig } from 'vitepress'

export default defineConfig({
    title: "SUAT-YSYX 资源中心",
    description: "文件下载与公告发布平台",
    // ...
})
```

### 添加新页面

1. 在 `docs/` 目录下创建 `.md` 文件
2. 在 `config.mts` 中添加导航和侧边栏配置
3. 重新构建: `npm run docs:build`

### 修改主题

VitePress 使用默认主题，可通过以下方式自定义:

- 修改 `config.mts` 中的 `themeConfig`
- 在 `docs/.vitepress/theme/` 创建自定义主题

## 后端开发

### API 接口

#### 获取数据

```
GET /api/data
```

返回所有数据（公告、文件列表、分类）。

#### 获取分类

```
GET /api/categories
```

返回自定义分类列表。

#### 更新分类

```
POST /api/categories
Content-Type: application/json

{
  "customCategories": ["分类1", "分类2"],
  "customSubCategories": ["子分类1", "子分类2"]
}
```

#### 添加公告

```
POST /api/announcements
Content-Type: application/json

{
  "title": "公告标题",
  "content": "公告内容",
  "link": "可选链接"
}
```

#### 删除公告

```
DELETE /api/announcements/:index
```

#### 上传文件

```
POST /api/upload
Content-Type: multipart/form-data

file: 文件
name: 文件名称 (可选)
description: 文件描述 (可选)
category: 分类 (可选)
subCategory: 子分类 (可选)
isVisible: 是否可见 (可选, 默认 true)
```

#### 删除文件

```
DELETE /api/files/:filename
```

### 数据存储

数据存储在 `data/data.json` 文件中:

```json
{
  "announcements": [
    {
      "title": "公告标题",
      "content": "公告内容",
      "link": "",
      "date": "2026-06-12T00:00:00.000Z"
    }
  ],
  "files": [
    {
      "name": "文件名称",
      "description": "文件描述",
      "filename": "存储文件名",
      "originalName": "原始文件名",
      "size": 1024,
      "type": "application/pdf",
      "date": "2026-06-12T00:00:00.000Z",
      "category": "课程资料",
      "subCategory": "",
      "isVisible": true
    }
  ],
  "customCategories": ["课程资料", "开发工具", "电子书籍", "其他资源"],
  "customSubCategories": ["编程环境", "仿真工具", "虚拟化", "编辑器", "实用工具"]
}
```

## 构建与部署

### 构建前端

```bash
npm run docs:build
```

构建输出到 `dist/` 目录。

### 启动服务

```bash
# 使用 PM2
pm2 start ecosystem.config.js

# 或使用脚本
bash scripts/start.sh
```

### 重新构建并部署

```bash
bash scripts/start.sh
```

## 代码规范

### JavaScript

- 使用 ES6+ 语法
- 使用 `const` 和 `let`，避免 `var`
- 函数使用箭头函数
- 使用模板字符串

### Markdown

- 使用标准 Markdown 语法
- 代码块使用语法高亮
- 图片使用相对路径

## 调试技巧

### 前端调试

1. 启动开发服务器: `npm run docs:dev`
2. 打开浏览器开发者工具
3. 使用 Vue DevTools 扩展

### 后端调试

1. 使用 `console.log` 输出调试信息
2. 查看 PM2 日志: `pm2 logs suat-wiki`
3. 使用 Node.js 调试器: `node --inspect app.js`

## 常见问题

### Q: 如何添加新的文件分类？

A: 修改 `data/data.json` 中的 `customCategories` 数组，或通过 API 接口 `POST /api/categories` 更新。

### Q: 如何修改网站标题？

A: 修改 `docs/.vitepress/config.mts` 中的 `title` 字段。

### Q: 如何添加新的页面？

A: 在 `docs/` 目录下创建 `.md` 文件，然后在 `config.mts` 中添加导航配置。

### Q: 文件上传大小限制是多少？

A: 默认 2GB，可在 `app.js` 中修改 `multer` 配置。

## 贡献流程

1. Fork 项目
2. 创建功能分支: `git checkout -b feature/xxx`
3. 提交更改: `git commit -m 'Add feature xxx'`
4. 推送分支: `git push origin feature/xxx`
5. 创建 Pull Request

## 相关资源

- [VitePress 文档](https://vitepress.dev/)
- [Express 文档](https://expressjs.com/)
- [PM2 文档](https://pm2.keymetrics.io/)
- [Vue 3 文档](https://vuejs.org/)
