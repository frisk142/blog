## 博客框架

一个基于 Vue 3 + Vite 从零手敲的个人博客 / 开源前端模板。

## ✨ 特性

毛玻璃 UI + Canvas 萤火虫粒子背景

全局唯一音乐播放器（Composable 单例，切页面不断歌）

Markdown 文章自动扫描与渲染（`import.meta.glob` + `markdown-it`）

相册封面扇形叠放 + 详情页瀑布流 + 动态数据流清洗

路由懒加载 + 全局 Loading 动画 + 首屏 HTML 兜底动画

移动端适配 + 滑动显隐导航栏

数据与视图分离：配置、文章、图片均可替换

## 🛠️ 技术栈

- Vue 3 (`<script setup>`)
- Vue Router
- Vite
- markdown-it
- 原生 CSS Grid / Flex / Canvas

## 配置说明

src/config/ProFile.js：站点个人信息、头像、社交链接

src/config/gallery_config.js：相册配置（id、标题、描述、对应图片文件夹）

src/content/essay/：随笔 Markdown

src/content/tech/：技术文章 Markdown

src/content/profile_posts/：关于页 Markdown

src/assets/Images/：对应图片目录

图片和文章会自动通过 import.meta.glob 扫描。缺少个人内容时会回退到默认占位图与示例数据。

## 项目主要结构

src/

  assets/       静态资源与图片
  
  components/   通用组件
  
  composables/  组合式函数（音乐、Markdown 等）
  
  config/       站点与相册配置
  
  content/      Markdown 内容
  
  router/       路由配置
  
  view_data/    数据流清洗层
  
  views/        页面视图

## 🚀 本地运行

```bash
npm install
npm run dev
