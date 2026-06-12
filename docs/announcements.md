# 公告中心

<div id="announcements-container">
  <p>加载中...</p>
</div>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  loadAnnouncements()
})

// 加载公告数据
async function loadAnnouncements() {
  try {
    const container = document.getElementById('announcements-container');
    
    // 从服务器API读取数据
    const response = await fetch('/api/data');
    if (response.ok) {
      const data = await response.json();
      const announcements = data.announcements || [];
      
      if (announcements.length === 0) {
        container.innerHTML = '<p>暂无公告</p>';
        return;
      }
      
      container.innerHTML = announcements.map(item => `
        <details style="border: 1px solid #ddd; padding: 1rem; margin-bottom: 1rem; border-radius: 8px;">
          <summary style="font-weight: bold; font-size: 1.3em; cursor: pointer;">${item.title}</summary>
          <div style="margin-top: 1rem;">
            <p>${item.content}</p>
            ${item.link ? `<p><a href="${item.link}" target="_blank">查看详情 →</a></p>` : ''}
            <p style="color: #666; font-size: 0.9rem;">发布时间: ${new Date(item.date).toLocaleString()}</p>
          </div>
        </details>
      `).join('');
    } else {
      container.innerHTML = '<p>加载公告失败</p>';
    }
  } catch (error) {
    console.error('加载公告错误:', error);
    if (document.getElementById('announcements-container')) {
      document.getElementById('announcements-container').innerHTML = '<p>加载公告失败</p>';
    }
  }
}
</script>