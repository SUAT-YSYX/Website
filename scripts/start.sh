#!/bin/bash
# 启动脚本 - 使用 PM2 管理服务

cd /home/ysyx-user/wiki || exit 1

echo "停止旧服务..."
pm2 stop suat-wiki 2>/dev/null || true
sleep 1

echo "构建静态文件..."
npm run docs:build

echo "启动新服务..."
pm2 start ecosystem.config.js

sleep 1
echo "启动完成"
pm2 status