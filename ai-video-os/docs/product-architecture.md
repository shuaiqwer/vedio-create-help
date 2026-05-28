# AI Video OS 产品方案

## 1. 产品信息架构图

```text
AI Video OS
├── Dashboard
│   ├── 生产态势总览
│   ├── 工作流全景
│   ├── AI 助手建议
│   └── 效率与风险指标
├── 项目管理
│   ├── 项目矩阵
│   ├── 资源调度
│   ├── 版本与审批
│   └── 资产管理
├── AI 脚本
│   ├── Prompt Studio
│   ├── 脚本版本树
│   ├── 导演建议
│   └── 脚本到分镜映射
├── 分镜系统
│   ├── 分镜卡片墙
│   ├── 镜头元数据
│   ├── AI 预览图
│   └── 连续性分析
├── AI 生成
│   ├── 文生视频
│   ├── 图生视频
│   ├── 角色与场景一致性
│   └── 批量生成队列
├── 视频编辑
│   ├── 实时预览
│   ├── AI 控制台
│   ├── 多轨时间轴
│   └── 版本与渲染
├── 音频设计
│   ├── 配音导演
│   ├── BGM 匹配
│   ├── 自动卡点
│   └── 混音与响度
├── 包装系统
│   ├── 字幕动画
│   ├── Logo 动画
│   ├── 粒子特效
│   └── 转场模板
├── 渲染输出
│   ├── 输出矩阵
│   ├── QC 检测
│   ├── 版本归档
│   └── 平台发布
└── 数据分析
    ├── 效率漏斗
    ├── 镜头热力图
    ├── 成本分析
    └── 模型反馈闭环
```

## 2. 页面路由结构

| 路由 | 页面 | 目标 |
| --- | --- | --- |
| / | Dashboard 首页 | 总览工作流、核心指标、AI 助手和协同态势 |
| /projects | 项目管理页 | 管理项目矩阵、资源、版本、审批和资产库 |
| /script | AI 脚本页 | 将 Prompt 转换为脚本、台词、节奏和镜头建议 |
| /storyboard | 分镜页 | 以电影分镜卡片形式管理镜头设计与连续性 |
| /generate | AI 视频生成页 | 统一管理素材生成和一致性控制 |
| /editor | 视频编辑页 | 工业级多轨时间轴与 AI 控制面板 |
| /audio | 音频页 | 配音、BGM、自动卡点与混音 |
| /packaging | 包装页 | 字幕、Logo、粒子、转场模板 |
| /output | 输出页 | 渲染任务、交付规格、QC 与归档 |
| /analytics | 数据分析页 | 效率、成本、镜头表现与模型反馈 |

## 3. 工作流结构

1. 灵感收集：上传参考视频、图片、Brand Brief、Moodboard，AI 解析风格、色彩、节奏、镜头语言和目标受众。
2. AI 脚本生成：用一句话或简报生成脚本、旁白、节奏和镜头结构。
3. AI 分镜系统：脚本拆解为镜头卡片，附带镜头编号、景别、运镜方式、时长和 AI 预览图。
4. AI 素材生成：根据分镜批量生成视频片段、角色动画、产品镜头和场景镜头。
5. AI 视频编辑器：将镜头拖入多轨时间轴，联动实时预览和 AI 导演控制台。
6. AI 音频系统：生成配音、选择 BGM、自动卡点并建立混音方案。
7. AI 包装系统：自动生成字幕动画、Logo 动画、转场和粒子特效。
8. 渲染输出：按多平台规格输出，执行 QC 检查并归档。
9. 协同评审：导演、客户、运营逐帧评论、版本对比和任务闭环。
10. 数据分析：复盘成本、效率、镜头表现和模型命中率，优化下次生产。

## 4. 页面 UI 布局

### 全局框架

- 左侧固定侧栏：品牌、主导航、系统状态。
- 顶部全局头部：页标题、全局搜索、AI Director 状态、通知。
- 主工作区：卡片式工业面板，保持大留白和强秩序。

### 编辑器布局

- 左侧：工作流导航、素材仓库、场景资产。
- 中间：超大实时预览区域，支持镜头切换和状态显示。
- 右侧：AI 控制面板，控制运镜、光影、动作、风格、特效。
- 底部：多轨道时间轴，含视频、音频、特效、字幕轨。

## 5. Dashboard 设计

- 顶部工作流卡片墙：10 个阶段从灵感收集到数据分析形成完整生产链。
- 中间核心区：模拟真实视频编辑器，展示实时预览、分镜缩略图、参数面板和时间轴缩略视图。
- 左侧指标区：效率、成本、协同和产能 KPI。
- 右侧 AI 助手区：给出当前镜头的创意建议和生成方案。
- 下方能力模块区：脚本、素材、特效、音频、输出、协同等核心系统入口。

## 6. 时间轴设计

- 轨道类型：视频轨、覆盖轨、音频轨、配音轨、特效轨、字幕轨。
- 交互：拖拽、裁剪、缩放、对齐吸附、自动卡点、版本标记。
- 视觉：圆角块状剪辑片段、低饱和暗色基底、用强调色区分轨道类型。
- AI 辅助：自动补空白、智能切点、镜头节奏分析、口播同步字幕。

## 7. AI 工作流设计

- AI Director：根据品牌目标和镜头内容自动给出节奏、运镜和情绪曲线建议。
- AI Generation Factory：按 Storyboard 批量生成镜头，并保证角色、场景、光影一致性。
- AI Audio Engine：将脚本节奏映射到配音、音乐和节拍。
- AI Packaging Engine：生成字幕、Logo 动画和转场模板。
- AI Analytics Loop：把数据反馈给提示词模板、模型配置和审批规则。

## 8. 前端组件树

```text
app/
├── layout.tsx
├── page.tsx
├── projects/page.tsx
├── script/page.tsx
├── storyboard/page.tsx
├── generate/page.tsx
├── editor/page.tsx
├── audio/page.tsx
├── packaging/page.tsx
├── output/page.tsx
└── analytics/page.tsx

components/
├── chrome/app-shell.tsx
├── providers.tsx
├── dashboard/dashboard-view.tsx
├── storyboard/storyboard-view.tsx
├── editor/editor-workspace.tsx
├── editor/timeline.tsx
└── workspace/
    ├── workspace-page.tsx
    └── section-card.tsx
```

## 9. 数据库结构

### 核心表

| 表名 | 关键字段 | 用途 |
| --- | --- | --- |
| organizations | id, name, plan, branding_config | 企业组织与品牌配置 |
| users | id, organization_id, role, profile | 用户、权限与角色 |
| projects | id, organization_id, name, status, aspect_ratio, owner_id | 视频项目主表 |
| briefs | id, project_id, prompt, audience, references, tone | Brand Brief 与 Prompt |
| scripts | id, project_id, version, content, narration, pacing_map | AI 生成脚本 |
| storyboards | id, project_id, script_id, version, status | 分镜版本 |
| storyboard_shots | id, storyboard_id, shot_no, lens, movement, duration, prompt, image_url | 镜头卡片数据 |
| assets | id, project_id, type, source_url, metadata, consistency_hash | 素材资产库 |
| generations | id, shot_id, model, seed, status, output_url, cost | 生成任务记录 |
| timelines | id, project_id, version, duration, metadata | 时间轴主表 |
| timeline_tracks | id, timeline_id, type, order | 轨道表 |
| timeline_clips | id, track_id, asset_id, start_at, end_at, params | 轨道剪辑片段 |
| audio_tracks | id, project_id, type, source_url, transcript, loudness | 音频资源 |
| packaging_templates | id, organization_id, name, type, config | 字幕、转场、Logo 模板 |
| renders | id, project_id, preset, status, output_url, qc_report | 输出任务 |
| comments | id, project_id, shot_id, timeline_clip_id, author_id, content, frame | 评论与协作 |
| analytics_events | id, project_id, event_type, payload, created_at | 生产数据埋点 |

## 10. API 结构

### 项目与工作流

- GET /api/projects
- POST /api/projects
- GET /api/projects/:projectId
- POST /api/projects/:projectId/briefs
- POST /api/projects/:projectId/scripts/generate
- POST /api/projects/:projectId/storyboards/generate
- POST /api/projects/:projectId/generations/batch
- POST /api/projects/:projectId/timelines

### 镜头与编辑器

- GET /api/storyboards/:storyboardId/shots
- PATCH /api/shots/:shotId
- POST /api/timelines/:timelineId/clips
- PATCH /api/clips/:clipId
- POST /api/timelines/:timelineId/beatmap
- POST /api/editor/preview/session

### 音频与包装

- POST /api/audio/voice/generate
- POST /api/audio/bgm/match
- POST /api/packaging/subtitles/generate
- POST /api/packaging/logo/render

### 输出与分析

- POST /api/renders
- GET /api/renders/:renderId
- GET /api/analytics/projects/:projectId/overview
- GET /api/analytics/projects/:projectId/heatmap
- POST /api/comments

## 11. 文件目录结构

```text
ai-video-os/
├── app/
├── components/
├── docs/
├── lib/
├── stores/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## 12. React 组件结构

- AppShell：全局侧栏、头部、页面承载。
- DashboardView：全景总览、工作流卡片墙、编辑器预览、AI 助手。
- StoryboardView：分镜卡片墙、镜头详情、连续性分析。
- EditorWorkspace：编辑器核心页面。
- Timeline：多轨时间轴视图。
- WorkspacePage：项目管理、脚本、生成、音频、包装、输出、分析的通用页面容器。
- SectionCard：标准信息卡片单元。

## 13. 动效方案

- 页面切换：轻量淡入上移，保持专业克制。
- 工作流卡片：按序列级联出现，强调流程感。
- 时间轴片段：hover 高亮、拖拽阴影、缩放时平滑宽度过渡。
- AI 生成状态：使用轻微发光和脉冲表现计算进行中。
- AI 助手面板：建议卡片以渐进展开而非剧烈动画，避免干扰编辑。

## 14. 设计系统规范

- 风格关键词：cinematic、futuristic、industrial、premium、minimal。
- 布局：12 栏逻辑但以工业面板为主，圆角大面板 + 超细边框 + 大留白。
- 组件：所有重要信息放在玻璃拟态暗面板中，强化秩序感。
- 图标：使用线性图标，与精密工业软件一致。
- 文案：短句、专业、强动作词，避免泛 AI 营销措辞。

## 15. 字体 / 颜色 / 间距系统

### 字体

- Display：Space Grotesk，用于大标题和数值。
- Sans：IBM Plex Sans，用于正文与 UI 控件。
- Mono：JetBrains Mono，用于时间码、技术参数和轨道信息。

### 颜色

- Background: #05070C
- Surface: #0C1017
- Surface Strong: #101621
- Text: #F5F7FB
- Muted: #8B93A8
- Accent: #8C7CFF
- Accent Deep: #5648D9
- Signal: #77D6C1
- Warning: #F4C067

### 间距

- 基础步长：4
- 卡片内边距：20 / 24 / 32
- 面板圆角：24 / 28 / 32
- 区块垂直间距：24 / 32 / 48
- 页面最大宽度：1800px