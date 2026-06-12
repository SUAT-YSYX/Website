# 部署指南

本文档说明如何部署 SUAT-YSYX 资源中心网站。

## 服务器要求

- **操作系统**: Linux (推荐 Debian/Ubuntu)
- **Node.js**: >= 18.x
- **npm**: >= 9.x
- **Nginx**: >= 1.18
- **PM2**: >= 5.x (全局安装)

## 部署步骤

### 1. 安装依赖

```bash
# 安装 Node.js (如未安装)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装 PM2
npm install -g pm2

# 安装 Nginx
sudo apt-get install -y nginx
```

### 2. 克隆项目

```bash
cd /home/ysyx-user
git clone https://github.com/SUAT-YSYX/Website.git wiki
cd wiki
```

### 3. 安装项目依赖

```bash
npm install
```

### 4. 构建前端

```bash
npm run docs:build
```

### 5. 配置 Nginx

```bash
# 复制 Nginx 配置
sudo cp nginx/suat_ysyx_org /etc/nginx/sites-available/

# 创建软链接
sudo ln -s /etc/nginx/sites-available/suat_ysyx_org /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重启 Nginx
sudo systemctl restart nginx
```

Nginx 配置内容:

```nginx
server {
    listen 80;
    server_name suat.ysyx.org;
    client_max_body_size 2048M;

    location / {
        proxy_pass http://localhost:3007;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    location /uploads {
        proxy_pass http://localhost:3007;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### 6. 启动服务

```bash
# 使用 PM2 启动
pm2 start ecosystem.config.js

# 保存 PM2 进程列表
pm2 save

# 设置开机自启
pm2 startup
```

### 7. 验证部署

```bash
# 检查服务状态
pm2 status

# 检查端口监听
lsof -i :3007

# 测试访问
curl -I http://suat.ysyx.org
```

## 更新部署

```bash
# 拉取最新代码
git pull

# 安装依赖（如有更新）
npm install

# 重新构建前端
npm run docs:build

# 重启服务
pm2 restart suat-wiki
```

## 备份与恢复

### 备份

```bash
# 备份数据文件
cp data/data.json /backup/data.json.bak

# 备份上传文件
tar -czf /backup/uploads.tar.gz uploads/

# 备份 Nginx 配置
cp /etc/nginx/sites-available/suat_ysyx_org /backup/nginx.conf.bak
```

### 恢复

```bash
# 恢复数据文件
cp /backup/data.json.bak data/data.json

# 恢复上传文件
tar -xzf /backup/uploads.tar.gz

# 重启服务
pm2 restart suat-wiki
```

## 故障排查

### 服务无法启动

```bash
# 检查端口占用
lsof -i :3007

# 查看 PM2 日志
pm2 logs suat-wiki

# 检查 Node.js 进程
ps aux | grep node
```

### Nginx 502 错误

```bash
# 检查 Node.js 服务是否运行
pm2 status

# 检查 Nginx 配置
sudo nginx -t

# 查看 Nginx 错误日志
sudo tail -f /var/log/nginx/error.log
```

### 文件上传失败

```bash
# 检查 uploads 目录权限
ls -la uploads/

# 检查磁盘空间
df -h

# 检查 Nginx 上传大小限制
grep client_max_body_size /etc/nginx/sites-available/suat_ysyx_org
```

## 监控

### PM2 监控

```bash
# 查看实时监控
pm2 monit

# 查看进程信息
pm2 info suat-wiki
```

### 日志查看

```bash
# 查看应用日志
pm2 logs suat-wiki

# 查看错误日志
pm2 logs suat-wiki --err

# 查看 Nginx 日志
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## 性能优化

### 1. 启用 Gzip 压缩

在 Nginx 配置中添加:

```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
```

### 2. 配置缓存

```nginx
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 3. PM2 集群模式

修改 `ecosystem.config.js`:

```javascript
module.exports = {
  apps: [{
    name: 'suat-wiki',
    script: './app.js',
    instances: 'max',  // 使用所有 CPU 核心
    exec_mode: 'cluster',
    // ...
  }]
};
```

## 安全建议

1. **定期更新依赖**: `npm audit fix`
2. **使用 HTTPS**: 配置 SSL 证书
3. **限制上传文件类型**: 在 app.js 中配置 multer
4. **定期备份**: 设置自动备份脚本
5. **监控日志**: 及时发现异常访问
