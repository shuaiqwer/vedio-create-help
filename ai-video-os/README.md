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

## AI 接入

- 脚本页新增了模型接入面板，可在 Local AI 和 OpenAI 之间切换。
- Local AI 默认使用 Ollama 原生接口，推荐直接接 Ollama： http://127.0.0.1:11434
- OpenAI 通过服务端环境变量 OPENAI_API_KEY 调用。
- 模型下拉框由服务端动态拉取：Local AI 读取 Ollama tags，OpenAI 读取官方 models 列表。
- 可复制 .env.example 为 .env.local 后填写对应配置。

## 工程说明

- app: Next.js App Router 页面
- components: 页面与业务组件
- lib: 导航与页面内容配置
- stores: Zustand 状态
- docs/product-architecture.md: 产品架构与工程化设计说明