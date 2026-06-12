console.log('APP JS VERSION: 2026-04-17 visible-fix');
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3007;

// 数据文件路径
const DATA_FILE = path.join(__dirname, 'data', 'data.json');

const getCorrectName = (originalname) => {
    // 强制将 Multer 错误的 latin1 编码转回 UTF-8
    return Buffer.from(originalname, 'latin1').toString('utf8');
};


// 确保数据文件存在
function initDataFile() {
    if (!fs.existsSync(DATA_FILE)) {
        fs.writeFileSync(DATA_FILE, JSON.stringify({ 
            announcements: [], 
            files: [],
            customCategories: ['课程资料', '开发工具', '电子书籍', '其他资源'],
            customSubCategories: ['编程环境', '仿真工具', '虚拟化', '编辑器', '实用工具']
        }, null, 2));
    }
}

// 读取数据
function readData() {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        const parsed = JSON.parse(data);
        
        if (!parsed.customCategories) {
            parsed.customCategories = ['课程资料', '开发工具', '电子书籍', '其他资源'];
        }
        if (!parsed.customSubCategories) {
            parsed.customSubCategories = ['编程环境', '仿真工具', '虚拟化', '编辑器', '实用工具'];
        }

        if (!parsed.files) {
            parsed.files = [];
        }

        // 兼容旧数据：默认都展示
        parsed.files = parsed.files.map(file => {
            const rawVisible = file.isVisible;
            const normalizedVisible =
                rawVisible === undefined
                    ? true
                    : !(rawVisible === false || rawVisible === 'false' || rawVisible === 0 || rawVisible === '0');

            return {
                ...file,
                isVisible: normalizedVisible
            };
        });
        
        return parsed;
    } catch (error) {
        return { 
            announcements: [], 
            files: [],
            customCategories: ['课程资料', '开发工具', '电子书籍', '其他资源'],
            customSubCategories: ['编程环境', '仿真工具', '虚拟化', '编辑器', '实用工具']
        };
    }
}

// 保存数据
function saveData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// 配置文件上传
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, uniqueSuffix + ext);
    }
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 2 * 1024 * 1024 * 1024 // 2 GB
    }
});

// 中间件配置
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// API路由
app.get('/api/data', (req, res) => {
    try {
        const data = readData();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: '读取数据失败' });
    }
});

// 获取自定义分类
app.get('/api/categories', (req, res) => {
    try {
        const data = readData();
        res.json({
            customCategories: data.customCategories || ['课程资料', '开发工具', '电子书籍', '其他资源'],
            customSubCategories: data.customSubCategories || ['编程环境', '仿真工具', '虚拟化', '编辑器', '实用工具']
        });
    } catch (error) {
        res.status(500).json({ error: '读取分类失败' });
    }
});

// 更新自定义分类
app.post('/api/categories', (req, res) => {
    try {
        const data = readData();
        const { customCategories, customSubCategories } = req.body;
        
        if (customCategories) {
            data.customCategories = customCategories;
        }
        if (customSubCategories) {
            data.customSubCategories = customSubCategories;
        }
        
        saveData(data);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: '更新分类失败' });
    }
});

// API路由 - 添加公告
app.post('/api/announcements', (req, res) => {
    try {
        const { title, content, link } = req.body;
        const data = readData();
        
        data.announcements.push({
            title,
            content,
            link,
            date: new Date().toISOString()
        });
        
        saveData(data);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: '添加公告失败' });
    }
});

// API路由 - 删除公告
app.delete('/api/announcements/:index', (req, res) => {
    try {
        const index = parseInt(req.params.index);
        const data = readData();
        
        if (index >= 0 && index < data.announcements.length) {
            data.announcements.splice(index, 1);
            saveData(data);
            res.json({ success: true });
        } else {
            res.status(400).json({ error: '无效的索引' });
        }
    } catch (error) {
        res.status(500).json({ error: '删除公告失败' });
    }
});

// API路由 - 上传文件
const parseBoolean = (value, defaultValue = true) => {
    if (value === undefined || value === null || value === '') return defaultValue;
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
        return ['true', '1', 'yes', 'on'].includes(value.toLowerCase());
    }
    return Boolean(value);
};

// API路由 - 上传文件
app.post('/api/upload', upload.single('file'), (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: '没有文件上传' });
        
        const originalName = getCorrectName(req.file.originalname);
        const { name, description, category, subCategory, isVisible } = req.body;
        
        const data = readData();
        data.files.push({
            name: name || originalName,
            description: description || '',
            filename: req.file.filename,
            originalName: originalName,
            size: req.file.size,
            type: req.file.mimetype,
            date: new Date().toISOString(),
            category: category || '其他资源',
            subCategory: subCategory || '',
            isVisible: parseBoolean(isVisible, true)
        });
        
        saveData(data);
        res.json({
            success: true,
            file: {
                name: name || originalName,
                filename: req.file.filename,
                isVisible: parseBoolean(isVisible, true)
            }
        });
    } catch (error) {
        console.error('【上传路由报错】:', error);
        res.status(500).json({ error: '上传失败' });
    }
});




// API路由 - 删除文件
app.delete('/api/files/:filename', (req, res) => {
    try {
        const filename = req.params.filename;
        const data = readData();
        
        const fileIndex = data.files.findIndex(file => file.filename === filename);
        
        if (fileIndex !== -1) {
            const file = data.files[fileIndex];
            
            // 删除物理文件
            const filePath = path.join(__dirname, 'uploads', file.filename);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
            
            // 从数据中删除
            data.files.splice(fileIndex, 1);
            saveData(data);
            
            res.json({ success: true });
        } else {
            res.status(404).json({ error: '文件未找到' });
        }
    } catch (error) {
        res.status(500).json({ error: '删除文件失败' });
    }
});

// 静态文件服务 - 特殊路由优先
app.use('/admin.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'build/admin.html'));
});


// 上传文件静态服务
app.use('/uploads', express.static('uploads'));

// public目录静态文件服务
app.use('/source', express.static('/home/ysyx-user/public/source'));

// VitePress构建输出静态文件服务
app.use(express.static('vitepress_dist_new2'));

// 根目录静态文件服务（最后）
app.use(express.static(__dirname));

// 初始化数据文件
initDataFile();

// 启动服务器
app.listen(PORT, '0.0.0.0', () => {
    console.log('服务器运行在 http://0.0.0.0:' + PORT);
});
