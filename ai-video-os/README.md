# AI Video OS

FilmFlow AI Video OS 是一个面向企业级视频生产团队的下一代 AI 视频工业工作流平台原型，采用 Next.js、React、TypeScript、TailwindCSS、Framer Motion、Zustand 和 React Query 搭建。

## 启动方式

```bash
npm install
npm run dev
```

默认首页为 Dashboard，总计提供 10 个页面路由：

- /
- /projects
- /script
- /storyboard
- /generate
- /editor
- /audio
- /packaging
- /output
- /analytics

## 工程说明

- app: Next.js App Router 页面
- components: 页面与业务组件
- lib: 导航与页面内容配置
- stores: Zustand 状态
- docs/product-architecture.md: 产品架构与工程化设计说明