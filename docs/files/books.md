# 电子书籍

<div id="files-page">
  <!-- 分类筛选按钮 -->
  <div id="category-filters" style="margin-bottom: 2rem; display: flex; gap: 10px; flex-wrap: wrap;">
    <div id="all-categories">
      <!-- 动态生成的分类按钮将在这里显示 -->
    </div>
  </div>

  <!-- 子分类筛选按钮 -->
  <div id="sub-category-filters" style="margin-bottom: 2rem; display: flex; gap: 10px; flex-wrap: wrap; display: none;">
    <div id="all-sub-categories">
      <!-- 动态生成的子分类按钮将在这里显示 -->
    </div>
  </div>

  <!-- 文件列表 -->
  <div id="files-container">
    <p>加载中...</p>
  </div>
</div>

<style>
.filter-btn {
  padding: 10px 20px;
  border: 2px solid #e0e0e0;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s ease;
  color: #333;
}

.filter-btn:hover {
  border-color: #007bff;
  background: #f8f9fa;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 123, 255, 0.1);
}

.filter-btn.active {
  background: #007bff;
  color: white;
  border-color: #007bff;
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);
}

.file-card {
  border: 1px solid #e0e0e0;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  border-radius: 12px;
  background: white;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.file-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  border-color: #007bff;
}

.file-title {
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #2c3e50;
}

.file-category {
  display: inline-block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  margin-left: 10px;
  font-weight: 500;
}

.file-sub-category {
  display: inline-block;
  background: linear-gradient(135deg, #28a745 0%, #218838 100%);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  margin-left: 10px;
  font-weight: 500;
}

.file-description {
  color: #666;
  margin: 10px 0;
  line-height: 1.6;
}

.file-meta {
  margin: 15px 0;
  color: #888;
  font-size: 0.9rem;
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.file-meta span {
  display: flex;
  align-items: center;
  gap: 5px;
}

.download-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 10px 24px;
  text-decoration: none;
  border-radius: 8px;
  display: inline-block;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.download-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
}

.file-date {
  color: #999;
  font-size: 0.85rem;
  margin-top: 10px;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #999;
  font-size: 1.1rem;
}

.empty-state::before {
  content: "📭";
  display: block;
  font-size: 4rem;
  margin-bottom: 1rem;
}
</style>

<script setup>
import { onMounted } from 'vue'

let allFiles = [];
let currentCategory = '电子书籍';
let currentSubCategory = '全部';
let filteredFiles = [];

onMounted(() => {
  loadFiles()
})

// 加载文件数据
async function loadFiles() {
  try {
    const container = document.getElementById('files-container');
    
    // 从服务器API读取数据
    const response = await fetch('/api/data');
    if (response.ok) {
      const data = await response.json();
      // 只显示类别为"电子书籍"的文件
      allFiles = data.files.filter(file => file.category === '电子书籍');
      filteredFiles = allFiles; // 初始化过滤后的文件列表
      
      if (allFiles.length === 0) {
        container.innerHTML = '<div class="empty-state">该分类暂无文件</div>';
        return;
      }
      
      // 生成分类按钮
      generateCategoryButtons();
      
      // 显示所有电子书籍文件
      displayFiles(filteredFiles);
    } else {
      container.innerHTML = '<div class="empty-state">加载文件失败</div>';
    }
  } catch (error) {
    console.error('加载文件错误:', error);
    if (document.getElementById('files-container')) {
      document.getElementById('files-container').innerHTML = '<div class="empty-state">加载文件失败</div>';
    }
  }
}

// 显示文件列表
function displayFiles(files) {
  const container = document.getElementById('files-container');
  
  if (files.length === 0) {
    container.innerHTML = '<div class="empty-state">该分类暂无文件</div>';
    return;
  }
  
  container.innerHTML = files.map(item => `
    <div class="file-card">
      <div class="file-title">
        ${item.name}
        <span class="file-category">${item.category || '电子书籍'}</span>
        ${item.subCategory ? `<span class="file-sub-category">${item.subCategory}</span>` : ''}
      </div>
      <div class="file-description">${item.description}</div>
      <div class="file-meta">
        <span>📦 文件大小: ${formatFileSize(item.size)}</span>
        <span>📄 文件类型: ${item.type || '未知'}</span>
      </div>
      <div>
        <a href="/uploads/${item.filename}" target="_blank" download="${item.originalName || item.filename}" class="download-btn">
          📖 阅读书籍
        </a>
      </div>
      <div class="file-date">🕒 上传时间: ${new Date(item.date).toLocaleString('zh-CN')}</div>
    </div>
  `).join('');
}

// 格式化文件大小
function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
}

// 筛选文件（主分类）
function filterFilesFunc(category) {
  currentCategory = category;
  
  // 更新主分类按钮状态
  document.querySelectorAll('#category-filters .filter-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-category') === category) {
      btn.classList.add('active');
    }
  });
  
  // 筛选主分类
  if (category === '全部') {
    filteredFiles = allFiles;
  } else {
    filteredFiles = allFiles.filter(file => file.category === category);
  }
  
  // 根据子分类进一步筛选
  if (currentSubCategory !== '全部') {
    filteredFiles = filteredFiles.filter(file => 
      file.subCategory === currentSubCategory || 
      (currentSubCategory === '全部' && file.category === category)
    );
  }
  
  // 显示筛选后的文件
  displayFiles(filteredFiles);
  
  // 显示或隐藏子分类筛选器
  const subCategoryFilters = document.getElementById('sub-category-filters');
  if (category === '电子书籍') {
    subCategoryFilters.style.display = 'flex';
  } else {
    subCategoryFilters.style.display = 'none';
  }
  
  // 重置子分类筛选按钮状态
  document.querySelectorAll('#sub-category-filters .filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector('#sub-category-filters .filter-btn[data-sub-category="全部"]').classList.add('active');
}

// 筛选文件（子分类）
function filterSubCategoryFunc(subCategory) {
  currentSubCategory = subCategory;
  
  // 更新子分类按钮状态
  document.querySelectorAll('#sub-category-filters .filter-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-sub-category') === subCategory) {
      btn.classList.add('active');
    }
  });
  
  // 重新应用主分类筛选
  if (currentCategory === '全部') {
    filteredFiles = allFiles;
  } else {
    filteredFiles = allFiles.filter(file => file.category === currentCategory);
  }
  
  // 应用子分类筛选
  if (subCategory !== '全部') {
    filteredFiles = filteredFiles.filter(file => file.subCategory === subCategory);
  }
  
  // 显示筛选后的文件
  displayFiles(filteredFiles);
}

// 仅在客户端环境中将函数挂载到 window
if (typeof window !== 'undefined') {
  window.filterFiles = filterFilesFunc;
  window.filterSubCategory = filterSubCategoryFunc;
}
</script>
