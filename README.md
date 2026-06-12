# SUAT-YSYX 资源中心

一个基于 VitePress 和 Express 的资源管理平台，提供文件下载和公告发布功能。

---

## 🎯 项目简介

本项目是 SUAT-YSYX 工作室的资源管理平台，专注于两大核心功能：

- **📁 文件下载**: 提供课程资料、开发工具、电子书籍等资源的分类下载
- **📢 公告中心**: 发布重要通知、活动资讯和技术分享
- **🔐 管理后台**: 管理员可上传文件、发布公告

---

## 🚀 快速开始

### 前置要求

- Node.js >= 18
- npm >= 9
- PM2 (全局安装): `npm install -g pm2`

### 安装依赖

```bash
npm install
```

### 本地开发

```bash
npm run docs:dev
```

访问 `http://localhost:5173` 查看网站。

### 构建生产版本

```bash
npm run docs:build
```

构建输出位于 `dist/` 目录。

### 启动服务

```bash
# 使用 PM2 启动
pm2 start ecosystem.config.js

# 或使用启动脚本
bash scripts/start.sh
```

---

## 📂 项目结构

```
wiki/
├── app.js                     # Express 后端服务
├── data/                      # 数据存储目录
│   └── data.json              # 运行时数据
├── dist/                      # VitePress 构建输出
├── docs/                      # VitePress 源文件
│   ├── .vitepress/            # VitePress 配置
│   │   └── config.mts        # 网站配置文件
│   ├── files/                 # 文件下载页面
│   ├── announcements/         # 公告页面
│   ├── index.md               # 首页
│   └── ...
├── logs/                      # 日志目录
├── nginx/                     # Nginx 配置
├── scripts/                   # 脚本目录
│   ├── start.sh               # 启动脚本
│   └── build.sh               # 构建脚本
├── uploads/                   # 上传文件目录
├── ecosystem.config.js        # PM2 配置
├── package.json
└── README.md
```

---

## 🛠️ 常用命令

```bash
# 查看服务状态
pm2 status

# 查看日志
pm2 logs suat-wiki

# 重启服务
pm2 restart suat-wiki

# 停止服务
pm2 stop suat-wiki

# 重新构建并启动
bash scripts/start.sh
```

---

## 🌐 访问地址

- **主站**: http://suat.ysyx.org
- **管理后台**: http://suat.ysyx.org/admin.html

---

## 🎨 主要功能

### 文件下载

- **课程资料**: 科研实践课程全套资料
- **开发工具**: 编程环境、仿真工具、虚拟化软件
- **电子书籍**: 计算机和电子工程相关书籍
- **其他资源**: 教学游戏、项目工具等

### 公告中心

- **重要通知**: 系统更新、政策变更
- **活动资讯**: 讲座、分享会、竞赛
- **技术分享**: 教程、经验、项目案例

---

## 🛠️ 技术栈

- **前端**: VitePress 1.5.0 (Vue 3)
- **后端**: Express.js
- **进程管理**: PM2
- **Web服务器**: Nginx
- **构建工具**: Vite

---

## 📝 更新日志

### v3.0.0 (2026-06-12)

**重构优化**:
- ✨ 重组项目结构，规范化文件管理
- 🗑️ 清理冗余文件
- 📦 添加 PM2 进程管理
- 📚 完善项目文档
- 🔧 添加 Git 版本控制

### v2.0.0 (2025-12-15)

**重大更新**:
- ✨ 简化网站结构，聚焦核心功能
- 🎨 重新设计首页和导航
- 📁 优化文件分类管理
- 📢 改进公告展示方式

---

## 🤝 贡献指南

欢迎贡献！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

---

## 📮 联系我们

- **GitHub**: [SUAT-YSYX](https://github.com/SUAT-YSYX)
- **邮箱**: 联系工作室管理员

---

## 📄 许可证

本项目仅供学习和研究使用。

---

## 🙏 致谢

感谢所有为本项目做出贡献的同学和老师！

---

**SUAT-YSYX Studio** © 2024-2026
