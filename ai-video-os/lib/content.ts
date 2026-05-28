export type Metric = {
  label: string;
  value: string;
  detail: string;
};

export type Panel = {
  title: string;
  subtitle: string;
  badge: string;
  lines: string[];
  footer?: string;
};

export type WorkspaceContent = {
  eyebrow: string;
  title: string;
  description: string;
  metrics: Metric[];
  actionChips: string[];
  primaryPanels: Panel[];
  secondaryPanels: Panel[];
  footerPanels: Panel[];
};

export const dashboardMetrics: Metric[] = [
  { label: "制作效率提升", value: "80%+", detail: "AI 导演与自动编排降低前期沟通成本" },
  { label: "成本压缩", value: "60%+", detail: "镜头级复用与统一模型减少返工" },
  { label: "创意迭代速度", value: "10x", detail: "脚本、分镜、素材联动出样" },
  { label: "团队协同能力", value: "100+", detail: "评论、审批、渲染与版本一体化" }
];

export const coreModules = [
  {
    title: "脚本生成",
    subtitle: "AI 从品牌目标和用户画像生成多版本广告脚本。",
    badge: "策略层",
    lines: ["品牌 Brief 解析", "分段时长与节奏", "导演式旁白和台词"]
  },
  {
    title: "素材生成",
    subtitle: "统一角色、场景、光影和镜头语言的多镜头素材工厂。",
    badge: "镜头层",
    lines: ["角色一致性", "风格锁定", "镜头批量出片"]
  },
  {
    title: "AI 特效工坊",
    subtitle: "重绘、粒子、镜头特效和产品包装形成风格化镜头。",
    badge: "增强层",
    lines: ["镜头重绘", "粒子系统", "转场与风格滤镜"]
  },
  {
    title: "智能音频",
    subtitle: "配音、BGM、节拍和情绪曲线自动匹配镜头节奏。",
    badge: "声音层",
    lines: ["情绪语音", "自动卡点", "多语言配音"]
  },
  {
    title: "渲染输出",
    subtitle: "支持多平台规格、批量渲染和 QC 校验的交付管线。",
    badge: "交付层",
    lines: ["4K / 9:16 / 1:1", "码率模板", "批量发布"]
  },
  {
    title: "协同评审",
    subtitle: "导演、客户、运营在同一时间轴和镜头上完成反馈闭环。",
    badge: "协作层",
    lines: ["逐帧评论", "版本对比", "审批记录"]
  }
];

export const assistantActions = [
  {
    title: "未来科技探索",
    score: "95% 匹配",
    detail: "冷峻钛银、月面反射、高级质感的品牌氛围。"
  },
  {
    title: "产品细节展示",
    score: "92% 匹配",
    detail: "特写镜头与微距运镜结合，突出材质和工艺。"
  },
  {
    title: "品牌情绪表达",
    score: "89% 匹配",
    detail: "慢推、留白、音画同步，适合高端广告风格。"
  }
];

export const shotLibrary = [
  { id: "SHOT-01", title: "月面广角 Establishing", duration: "04s" },
  { id: "SHOT-02", title: "角色侧推 Close-up", duration: "03s" },
  { id: "SHOT-03", title: "产品悬浮展示", duration: "02s" },
  { id: "SHOT-04", title: "品牌 Logo 收束", duration: "02s" }
];

export const reviewFeed = [
  { author: "导演", note: "镜头 05 的推进速度再慢一些，情绪要更克制。", time: "00:23" },
  { author: "客户", note: "品牌主视觉很准确，建议加强产品近景的亮部轮廓。", time: "01:15" },
  { author: "剪辑", note: "BGM 第一次鼓点与字幕入场已经对齐。", time: "02:08" }
];

export const workspaceContent: Record<string, WorkspaceContent> = {
  projects: {
    eyebrow: "Program Management",
    title: "项目管理与资源调度",
    description: "从 Campaign、版本、角色资产到审批流，统一管理企业级视频生产计划。",
    metrics: [
      { label: "活跃项目", value: "28", detail: "覆盖广告、电商、品牌与动画团队" },
      { label: "并行镜头包", value: "174", detail: "镜头、音频、包装任务同时在制" },
      { label: "审批周期", value: "-42%", detail: "导演、客户、运营统一进入同一协作链路" }
    ],
    actionChips: ["项目看板", "里程碑管理", "人员与 GPU 资源", "版本审阅"],
    primaryPanels: [
      {
        title: "项目矩阵",
        subtitle: "按品牌、Campaign、季度和状态分层管理。",
        badge: "Portfolio",
        lines: ["电商夏季新品广告 / 8 镜头 / 审片中", "品牌片 2026 Q2 / 16 镜头 / 生成中", "动画短剧预告 / 24 镜头 / 配音中"],
        footer: "支持模板化项目复制、预算分摊和权限隔离。"
      },
      {
        title: "资源调度",
        subtitle: "导演、剪辑师、AI 算力与模型资源统一编排。",
        badge: "Ops",
        lines: ["GPU-A10 集群 / 78% 占用", "角色一致性模型 / 4 个版本", "品牌 LUT / 12 套已备案"],
        footer: "资源冲突通过优先级和 SLA 自动平衡。"
      }
    ],
    secondaryPanels: [
      {
        title: "评审日历",
        subtitle: "按项目里程碑驱动评审节奏。",
        badge: "Review",
        lines: ["周二 10:30 客户一审", "周三 14:00 导演复盘", "周五 18:00 全量输出验收"]
      },
      {
        title: "交付风险",
        subtitle: "识别可能影响周期和质量的瓶颈。",
        badge: "Risk",
        lines: ["镜头 12 角色一致性偏移", "BGM 授权文件待补齐", "TikTok 版输出规格未确认"]
      }
    ],
    footerPanels: [
      {
        title: "团队结构",
        subtitle: "导演、创意、剪辑、运营和客户角色清晰分工。",
        badge: "Org",
        lines: ["导演组 4", "剪辑组 8", "AI 运维 3", "品牌客户 12"]
      },
      {
        title: "资产库",
        subtitle: "角色、场景、声音、风格模板统一沉淀。",
        badge: "Assets",
        lines: ["品牌角色 21", "场景模板 58", "LUT 与字库 36", "常用 BGM 112"]
      },
      {
        title: "自动化规则",
        subtitle: "项目开始即绑定默认工作流和合规检查。",
        badge: "Rules",
        lines: ["镜头命名规则", "品牌色与字体锁定", "敏感词和法务检查"]
      }
    ]
  },
  script: {
    eyebrow: "AI Scripting",
    title: "AI 脚本与导演意图生成",
    description: "一句话生成广告脚本、节奏、台词、镜头意图和镜头建议，直接进入分镜系统。",
    metrics: [
      { label: "脚本出样时间", value: "45s", detail: "品牌简报到多版本脚本初稿" },
      { label: "脚本版本", value: "12", detail: "情绪、节奏和受众可快速切换" },
      { label: "导演建议", value: "36", detail: "镜头语言、旁白和节奏智能推荐" }
    ],
    actionChips: ["Prompt 输入", "品牌语气", "时长模板", "导演模式"],
    primaryPanels: [
      {
        title: "Prompt Studio",
        subtitle: "输入一句话，生成企业级广告脚本和旁白。",
        badge: "Input",
        lines: ["示例：生成一个苹果风格的耳机广告", "支持品牌调性、受众、平台、时长约束", "输出主脚本、镜头建议、节奏点和字幕文本"],
        footer: "脚本将同步生成可编辑分镜结构和镜头标签。"
      },
      {
        title: "导演逻辑面板",
        subtitle: "从镜头语言和情绪曲线层面指导脚本。",
        badge: "Direction",
        lines: ["开场吸引力 0-3 秒", "中段产品价值提升", "结尾品牌记忆点强化"],
        footer: "支持科技、高奢、极简、纪录片等导演风格模板。"
      }
    ],
    secondaryPanels: [
      {
        title: "台词与旁白",
        subtitle: "台词按角色和节拍自动对齐。",
        badge: "Voice",
        lines: ["开场旁白：听见未来的质感", "中段旁白：空间降噪与沉浸声场", "收尾旁白：为安静而设计"]
      },
      {
        title: "镜头建议",
        subtitle: "AI 自动给出景别、焦段和运镜方式。",
        badge: "Shots",
        lines: ["广角建立空间", "中景展现人物动作", "特写强化产品工艺"]
      }
    ],
    footerPanels: [
      {
        title: "脚本版本树",
        subtitle: "保留每一轮 Prompt 和导演反馈的演进轨迹。",
        badge: "Versioning",
        lines: ["V1 科技冷感", "V2 品牌温度增强", "V3 30 秒短版适配"]
      },
      {
        title: "品牌语言库",
        subtitle: "沉淀词汇、禁用词和固定表达方式。",
        badge: "Brand",
        lines: ["极简克制", "避免过度夸张", "强调工艺与质感"]
      },
      {
        title: "脚本到分镜映射",
        subtitle: "每一段脚本自动拆解为镜头卡片。",
        badge: "Flow",
        lines: ["旁白段落映射到镜头编号", "自动估算时长", "生成预览图 Prompt"]
      }
    ]
  },
  generate: {
    eyebrow: "AI Generation",
    title: "AI 素材生成与一致性工厂",
    description: "统一角色、场景、光影和风格，批量生成可直接进入时间轴的镜头素材。",
    metrics: [
      { label: "一致性评分", value: "96", detail: "角色、服饰、灯光与产品形态锁定" },
      { label: "日均镜头产能", value: "240", detail: "多节点并发生成与自动复用" },
      { label: "模型模板", value: "18", detail: "广告、品牌、产品、动画等场景模板" }
    ],
    actionChips: ["文生视频", "图生视频", "视频延展", "产品动画"],
    primaryPanels: [
      {
        title: "生成工厂",
        subtitle: "镜头级批量生成与重试机制。",
        badge: "Factory",
        lines: ["一键提交 Storyboard 批量渲染", "失败镜头自动回退到上一个稳定种子", "支持镜头、角色、场景维度的批量复制"]
      },
      {
        title: "一致性控制",
        subtitle: "在镜头之间统一产品、角色和光影特征。",
        badge: "Consistency",
        lines: ["角色脸部与服饰特征锁定", "品牌主色与材质参数锁定", "环境光和镜头噪点控制"]
      }
    ],
    secondaryPanels: [
      {
        title: "模型编排",
        subtitle: "按项目绑定不同生成模型和 LoRA。",
        badge: "Model Stack",
        lines: ["文本主模型", "动作参考模型", "品牌风格 LoRA"]
      },
      {
        title: "失败补救",
        subtitle: "生成异常自动归因并给出修复建议。",
        badge: "Recovery",
        lines: ["角色崩坏", "运镜不稳定", "材质偏差", "构图错位"]
      }
    ],
    footerPanels: [
      {
        title: "镜头队列",
        subtitle: "支持优先级、成本和时长预估。",
        badge: "Queue",
        lines: ["高优先级 16", "标准 84", "夜间离线 74"]
      },
      {
        title: "参考源",
        subtitle: "从图片、视频和品牌素材提取视觉锚点。",
        badge: "Reference",
        lines: ["品牌 KV 8", "竞品广告 12", "摄影参考 25"]
      },
      {
        title: "镜头缓存",
        subtitle: "复用可重复镜头降低算力消耗。",
        badge: "Cache",
        lines: ["近景产品转台", "背景粒子循环", "固定片尾包"]
      }
    ]
  },
  audio: {
    eyebrow: "Audio Design",
    title: "AI 音频、配音与节拍系统",
    description: "将语音、BGM、环境音和自动卡点整合为镜头级声音编排系统。",
    metrics: [
      { label: "配音方案", value: "24", detail: "支持情绪、语速、性别和语种切换" },
      { label: "BGM 命中率", value: "91%", detail: "按情绪曲线和节拍进行检索" },
      { label: "自动卡点", value: "37", detail: "根据切点自动生成节奏标记" }
    ],
    actionChips: ["AI 配音", "情绪语音", "BGM 匹配", "节拍映射"],
    primaryPanels: [
      {
        title: "语音导演",
        subtitle: "用导演语言控制配音情绪与停连。",
        badge: "Voice Directing",
        lines: ["更克制", "尾音更轻", "0.5 秒留白后进入下一镜头"]
      },
      {
        title: "音乐引擎",
        subtitle: "将节拍结构与镜头节奏对齐。",
        badge: "Music",
        lines: ["开场低频铺垫", "产品亮相鼓点强化", "片尾品牌音标识收束"]
      }
    ],
    secondaryPanels: [
      {
        title: "声道混音",
        subtitle: "对白、音乐、环境和特效独立控制。",
        badge: "Mix",
        lines: ["对白轨 -2dB", "BGM Sidechain", "环境音宽度 40%"]
      },
      {
        title: "平台适配",
        subtitle: "根据平台自动匹配响度规范。",
        badge: "QC",
        lines: ["短视频平台 LUFS", "电视广告响度", "电商站内自动压限"]
      }
    ],
    footerPanels: [
      {
        title: "素材库",
        subtitle: "音乐、音效和品牌音频资产结构化管理。",
        badge: "Library",
        lines: ["BGM 310", "品牌音效 48", "环境底噪 86"]
      },
      {
        title: "自动卡点表",
        subtitle: "根据镜头切换生成可编辑的节拍标记。",
        badge: "Beatmap",
        lines: ["0.8 秒", "2.1 秒", "4.0 秒", "6.4 秒"]
      },
      {
        title: "配音审批",
        subtitle: "品牌方可直接在句级文本上反馈。",
        badge: "Approval",
        lines: ["句级批注", "词汇替换建议", "多语言校审"]
      }
    ]
  },
  packaging: {
    eyebrow: "Motion Packaging",
    title: "字幕动画与品牌包装系统",
    description: "将字幕、Logo 动画、粒子特效和转场包装成可复用的工业化模板。",
    metrics: [
      { label: "包装模板", value: "32", detail: "字幕、片头、片尾和 Logo 动画模块化" },
      { label: "品牌一致性", value: "99%", detail: "字体、色彩、留白与动效统一" },
      { label: "复用率", value: "74%", detail: "多个品牌项目共享可复用包装基线" }
    ],
    actionChips: ["字幕动画", "Logo 动画", "粒子特效", "转场系统"],
    primaryPanels: [
      {
        title: "包装模板库",
        subtitle: "按品牌和平台沉淀可复用包装模版。",
        badge: "Templates",
        lines: ["品牌片头", "产品卖点字幕", "功能点贴片", "片尾 CTA"]
      },
      {
        title: "动态语义字幕",
        subtitle: "字幕按语气、停顿和镜头变化生成动态表现。",
        badge: "Kinetic Type",
        lines: ["关键词放大", "鼓点触发动画", "品牌色局部高亮"]
      }
    ],
    secondaryPanels: [
      {
        title: "粒子与特效",
        subtitle: "统一控制镜头级粒子和轻量 VFX。",
        badge: "FX",
        lines: ["尘埃", "光晕", "电流", "UI 线框"]
      },
      {
        title: "转场语言",
        subtitle: "转场与镜头语言一体化设计。",
        badge: "Transitions",
        lines: ["Match Cut", "Whip Pan", "光斑擦除", "品牌图形遮罩"]
      }
    ],
    footerPanels: [
      {
        title: "字体规范",
        subtitle: "中文、英文与数字系统完整定义。",
        badge: "Typography",
        lines: ["标题字", "界面字", "技术数字字"]
      },
      {
        title: "品牌包",
        subtitle: "色板、图形、 Logo 动效统一维护。",
        badge: "Brand Pack",
        lines: ["主色 1", "强调色 2", "留白规则", "图形网格"]
      },
      {
        title: "输出映射",
        subtitle: "包装参数自动适配不同平台版式。",
        badge: "Responsive",
        lines: ["16:9", "9:16", "1:1", "3:4"]
      }
    ]
  },
  output: {
    eyebrow: "Rendering Pipeline",
    title: "渲染输出与交付矩阵",
    description: "从母版输出、QC 校验到多平台交付，形成工业化交付闭环。",
    metrics: [
      { label: "队列任务", value: "42", detail: "多分辨率、多规格同时渲染" },
      { label: "一次通过率", value: "93%", detail: "模板化输出降低格式错误" },
      { label: "平台规格", value: "18", detail: "覆盖广告投放、电商和社媒平台" }
    ],
    actionChips: ["母版输出", "多规格分发", "QC 检测", "版本归档"],
    primaryPanels: [
      {
        title: "交付矩阵",
        subtitle: "同一时间轴映射出多平台交付规格。",
        badge: "Delivery",
        lines: ["品牌片 4K Master", "抖音 9:16 1080x1920", "电商详情页 1:1 1080x1080"]
      },
      {
        title: "渲染队列",
        subtitle: "按优先级和 GPU 节点分发渲染任务。",
        badge: "Queue",
        lines: ["优先级 A / 12 任务", "优先级 B / 21 任务", "离线批量 / 9 任务"]
      }
    ],
    secondaryPanels: [
      {
        title: "质量检测",
        subtitle: "输出前自动做黑帧、掉帧、静音和字幕检查。",
        badge: "QC",
        lines: ["黑帧扫描", "码率校验", "音视频长度匹配", "字幕越界检查"]
      },
      {
        title: "发布日志",
        subtitle: "完整记录交付时间、版本和审批人。",
        badge: "Audit",
        lines: ["v1.8 客户终审", "v1.9 平台适配", "v2.0 国际版输出"]
      }
    ],
    footerPanels: [
      {
        title: "转码模板",
        subtitle: "编码参数标准化，提高通过率。",
        badge: "Presets",
        lines: ["H.264", "ProRes", "WebM", "Alpha MOV"]
      },
      {
        title: "资产归档",
        subtitle: "按项目保留时间轴、脚本、素材与输出版本。",
        badge: "Archive",
        lines: ["脚本版本", "分镜版本", "母版", "平台版"]
      },
      {
        title: "发布回执",
        subtitle: "记录平台返回的投放结果与异常。",
        badge: "Receipts",
        lines: ["上传成功", "审核中", "被拒原因", "投放开始"]
      }
    ]
  },
  analytics: {
    eyebrow: "Production Analytics",
    title: "数据分析与生产决策中枢",
    description: "追踪效率、成本、镜头表现和团队协作质量，让 AI 视频生产形成持续优化闭环。",
    metrics: [
      { label: "镜头通过率", value: "88%", detail: "一次生成即可进入编辑阶段的镜头占比" },
      { label: "平均修订轮次", value: "2.3", detail: "导演、客户和运营之间的反馈往返次数" },
      { label: "单条成本下降", value: "-57%", detail: "相较传统制作流程的综合下降幅度" }
    ],
    actionChips: ["效率漏斗", "镜头质量", "团队协作", "ROI 分析"],
    primaryPanels: [
      {
        title: "生产漏斗",
        subtitle: "从脚本到输出的各阶段转化与耗时。",
        badge: "Funnel",
        lines: ["脚本生成 45s", "分镜确认 12m", "素材生成 38m", "输出归档 6m"]
      },
      {
        title: "镜头热力图",
        subtitle: "识别高返工、高风险和高表现镜头。",
        badge: "Heatmap",
        lines: ["镜头 03 高点击", "镜头 07 返工偏多", "镜头 12 留存最佳"]
      }
    ],
    secondaryPanels: [
      {
        title: "团队绩效",
        subtitle: "按项目、角色和工序维度衡量产能。",
        badge: "Team",
        lines: ["导演组 8 项目并行", "剪辑人均 14 镜头/天", "AI 运维平均恢复 7m"]
      },
      {
        title: "成本构成",
        subtitle: "拆解模型、渲染、人工与版权成本。",
        badge: "Cost",
        lines: ["模型费用 38%", "渲染费用 24%", "人工协作 28%", "音频授权 10%"]
      }
    ],
    footerPanels: [
      {
        title: "A/B 测试",
        subtitle: "不同脚本、镜头节奏和包装方案的数据差异。",
        badge: "Experiment",
        lines: ["版本 A 科技冷感", "版本 B 情绪温暖", "版本 C 强产品导向"]
      },
      {
        title: "客户视图",
        subtitle: "对外展示交付效率和版本质量。",
        badge: "Client",
        lines: ["交付准时率", "审片轮次", "通过率", "ROI"]
      },
      {
        title: "模型反馈",
        subtitle: "把生产结果反哺给模型和规则系统。",
        badge: "Learning",
        lines: ["命中风格模板", "常见失败模式", "高表现镜头范式"]
      }
    ]
  }
};

export const storyboardShots = [
  {
    id: "01",
    title: "月面建立镜头",
    lens: "24mm 广角",
    movement: "长镜头推入",
    duration: "04s",
    frame: "月面、长阴影、宇航员由远及近，营造高级科技感。",
    prompt: "moonlit cinematic landscape, astronaut walking toward camera, silver blue light, premium commercial",
    palette: "#5f6fff"
  },
  {
    id: "02",
    title: "角色侧面特写",
    lens: "50mm 标准",
    movement: "缓慢跟拍",
    duration: "03s",
    frame: "面罩反光中映出产品轮廓，人物姿态稳定。",
    prompt: "helmet reflection, controlled side tracking, industrial cinematic close-up",
    palette: "#8c7cff"
  },
  {
    id: "03",
    title: "产品悬浮展示",
    lens: "85mm 中长焦",
    movement: "旋转拉镜",
    duration: "02s",
    frame: "耳机在低重力环境中悬浮旋转，轮廓灯突出材质。",
    prompt: "floating premium headset, moon dust particles, glossy industrial lighting",
    palette: "#77d6c1"
  },
  {
    id: "04",
    title: "功能 UI 覆层",
    lens: "45mm 中景",
    movement: "静止镜头 + HUD 叠加",
    duration: "03s",
    frame: "降噪、空间音频和续航参数以 HUD 方式出现。",
    prompt: "premium ui overlay, futuristic HUD, industrial motion graphic",
    palette: "#f4c067"
  },
  {
    id: "05",
    title: "Logo 收束",
    lens: "35mm",
    movement: "快速推进后静止",
    duration: "02s",
    frame: "品牌 Logo 从尘埃粒子中出现，留白收尾。",
    prompt: "logo reveal, dust particles, premium negative space, cinematic ending",
    palette: "#ff8e7a"
  }
];

export const controlGroups = [
  { title: "运镜", items: ["推镜", "拉镜", "摇镜", "跟拍"] },
  { title: "光影", items: ["主光强度", "边缘轮廓", "反射强度", "雾化层"] },
  { title: "动作", items: ["速度曲线", "肢体细节", "目光方向", "物理惯性"] },
  { title: "风格", items: ["色彩密度", "胶片颗粒", "对比度", "高光滚降"] },
  { title: "特效", items: ["粒子", "镜头眩光", "重绘强度", "景深"] }
];

export const timelineTracks = [
  {
    name: "V1 主视频",
    type: "video",
    clips: [
      { title: "月面建立", duration: 4, accent: "#5f6fff" },
      { title: "角色侧拍", duration: 3, accent: "#8c7cff" },
      { title: "产品展示", duration: 2, accent: "#77d6c1" }
    ]
  },
  {
    name: "V2 功能覆盖",
    type: "overlay",
    clips: [
      { title: "HUD 动画", duration: 2, accent: "#f4c067" },
      { title: "Logo 收束", duration: 2, accent: "#ff8e7a" }
    ]
  },
  {
    name: "A1 BGM",
    type: "audio",
    clips: [
      { title: "Ambient Intro", duration: 4, accent: "#5cc8ff" },
      { title: "Beat Lift", duration: 5, accent: "#8c7cff" }
    ]
  },
  {
    name: "A2 配音",
    type: "audio",
    clips: [
      { title: "旁白段落 A", duration: 3, accent: "#77d6c1" },
      { title: "旁白段落 B", duration: 4, accent: "#77d6c1" }
    ]
  },
  {
    name: "FX 粒子",
    type: "fx",
    clips: [
      { title: "月尘粒子", duration: 4, accent: "#f4c067" },
      { title: "Logo Dust", duration: 2, accent: "#ff8e7a" }
    ]
  },
  {
    name: "SRT 字幕",
    type: "subtitle",
    clips: [
      { title: "听见未来的质感", duration: 3, accent: "#ffffff" },
      { title: "为安静而设计", duration: 2, accent: "#ffffff" }
    ]
  }
];