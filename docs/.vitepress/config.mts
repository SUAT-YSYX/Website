import { defineConfig } from 'vitepress'

export default defineConfig({
    title: "SUAT-YSYX 资源中心",
    description: "文件下载与公告发布平台",
    ignoreDeadLinks: true,
    cleanUrls: false,
    outDir: '../dist',
    themeConfig: {
        // 顶部导航栏
        nav: [
            { text: '首页', link: '/' },
            { text: '文件下载', link: '/files' },
            { text: '公告中心', link: '/announcements' },
            { text: '科研实践', link: '/kysj' }
        ],

        // 侧边栏配置
        sidebar: {
            // 文件下载页面侧边栏
            '/files': [
                {
                    text: '文件分类',
                    items: [
                        { text: '全部文件', link: '/files' },
                        { text: '课程资料', link: '/files/courses' },
                        { text: '开发工具', link: '/files/tools' },
                        { text: '电子书籍', link: '/files/books' },
                        { text: '其他资源', link: '/files/others' }
                    ]
                }
            ],
            
            // 公告中心页面侧边栏
            '/announcements': [
                {
                    text: '公告分类',
                    items: [
                        { text: '全部公告', link: '/announcements' },
                        { text: '重要通知', link: '/announcements/important' },
                        { text: '活动资讯', link: '/announcements/events' },
                        { text: '技术分享', link: '/announcements/tech' }
                    ]
                }
            ],
            
            // PE文档侧边栏
            '/PE': [
                {
                    text: 'PE实践教程',
                    items: [
                        { text: '简介', link: '/PE/introduction' },
                        { text: '第一章：环境搭建', link: '/PE/chapter1' },
                        { text: '第二章：点亮LED', link: '/PE/chapter2' },
                        { text: '第三章：PWM呼吸灯', link: '/PE/chapter3' },
                        { text: 'C51小车项目', link: '/PE/c51_car/index' }
                    ]
                }
            ],
            
            // 嵌入式wiki侧边栏
            '/embedded_wiki': [
                {
                    text: '嵌入式系统Wiki',
                    items: [
                        { text: '首页', link: '/embedded_wiki/' },
                        { text: 'C51单片机', link: '/embedded_wiki/C51单片机/' },
                        { text: '剧情模式', link: '/embedded_wiki/剧情' }
                    ]
                }
            ],
            
            // SUAT分享侧边栏
            '/SUAT_Sharing': [
                {
                    text: 'SUAT资源分享',
                    items: [
                        { text: '首页', link: '/SUAT_Sharing/' },
                        { text: '计算机科学', link: '/SUAT_Sharing/Computer/' },
                        { text: '生物学', link: '/SUAT_Sharing/Biology/' }
                    ]
                }
            ]
        },

        // 页脚配置
        footer: {
            message: "SUAT-YSYX Studio 资源中心",
            copyright: "Copyright © 2024-present SUAT-YSYX"
        }
    }
})