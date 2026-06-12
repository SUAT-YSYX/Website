# SUAT-YSYX 资源中心

一个基于 VitePress 的简洁资源管理平台，提供文件下载和公告发布功能。

---

## 🎯 项目简介

本项目是 SUAT-YSYX 工作室的资源管理平台，经过优化重构，专注于两大核心功能：

- **📁 文件下载**: 提供课程资料、开发工具、电子书籍等资源的分类下载
- **📢 公告中心**: 发布重要通知、活动资讯和技术分享

---

## 🚀 快速开始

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

构建输出位于 `docs/.vitepress/dist/` 目录。

### 预览构建结果

```bash
npm run docs:preview
```

---

## 📂 项目结构

```
wiki/
├── docs/                          # 文档源文件
│   ├── .vitepress/               # VitePress 配置
│   │   ├── config.mts           # 网站配置文件
│   │   └── dist/                # 构建输出
│   ├── public/                   # 静态资源
│   │   ├── source/              # 下载文件
│   │   ├── books/               # 电子书
│   │   └── games/               # 游戏文件
│   ├── files/                    # 文件下载页面
│   │   ├── courses.md           # 课程资料
│   │   ├── tools.md             # 开发工具
│   │   ├── books.md             # 电子书籍
│   │   └── others.md            # 其他资源
│   ├── announcements/            # 公告页面
│   │   ├── important.md         # 重要通知
│   │   ├── events.md            # 活动资讯
│   │   └── tech.md              # 技术分享
│   ├── index.md                  # 首页
│   ├── files.md                  # 文件下载主页
│   └── announcements.md          # 公告中心主页
├── package.json                   # 项目配置
├── build.sh                       # 构建脚本
├── ADMIN_GUIDE.md                # 后台管理教程
└── README.md                     # 本文件
```

---

## 📖 管理指南

详细的后台管理教程请查看 [ADMIN_GUIDE.md](./ADMIN_GUIDE.md)，包含：

- 文件上传和管理
- 公告发布和编辑
- 网站配置修改
- 部署和维护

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

- **框架**: VitePress 1.5.0
- **语言**: TypeScript / Markdown
- **构建工具**: Vite
- **运行环境**: Node.js

---

## 📝 更新日志

### v2.0.0 (2025-12-15)

**重大更新**:
- ✨ 简化网站结构，聚焦核心功能
- 🎨 重新设计首页和导航
- 📁 优化文件分类管理
- 📢 改进公告展示方式
- 📚 完善文档和教程

**技术改进**:
- 更新 VitePress 配置
- 优化构建流程
- 提升页面加载速度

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

**SUAT-YSYX Studio** © 2024-2025
