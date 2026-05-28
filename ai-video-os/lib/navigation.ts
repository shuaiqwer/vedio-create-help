import {
  AudioLines,
  Box,
  ChartColumnBig,
  Clapperboard,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Package,
  PanelsTopLeft,
  Sparkles,
  WandSparkles
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  summary: string;
  icon: LucideIcon;
};

export const navigation: NavItem[] = [
  { title: "Dashboard", href: "/", summary: "全局生产态势", icon: LayoutDashboard },
  { title: "项目管理", href: "/projects", summary: "项目与协作", icon: FolderKanban },
  { title: "AI脚本", href: "/script", summary: "创意转脚本", icon: FileText },
  { title: "分镜系统", href: "/storyboard", summary: "镜头与连续性", icon: PanelsTopLeft },
  { title: "AI生成", href: "/generate", summary: "素材与动画", icon: Sparkles },
  { title: "视频编辑", href: "/editor", summary: "工业级时间轴", icon: Clapperboard },
  { title: "音频设计", href: "/audio", summary: "配音与节奏", icon: AudioLines },
  { title: "包装系统", href: "/packaging", summary: "字幕与特效", icon: WandSparkles },
  { title: "渲染输出", href: "/output", summary: "多格式交付", icon: Package },
  { title: "数据分析", href: "/analytics", summary: "生产效率复盘", icon: ChartColumnBig }
];

export const workflowRail = [
  { id: "01", title: "灵感收集", caption: "参考片 / Brief / Moodboard", outcome: "多模态风格解析" },
  { id: "02", title: "脚本生成", caption: "一句话生成脚本", outcome: "时长 / 节奏 / 台词" },
  { id: "03", title: "分镜设计", caption: "镜头级分镜卡", outcome: "景别 / 运镜 / 时长" },
  { id: "04", title: "素材生成", caption: "文生视频 / 图生视频", outcome: "角色与场景一致" },
  { id: "05", title: "场景编辑", caption: "非线性镜头编排", outcome: "实时预览与调度" },
  { id: "06", title: "AI特效", caption: "重绘 / 粒子 / 风格化", outcome: "镜头级增强" },
  { id: "07", title: "音频设计", caption: "配音 / BGM / 自动卡点", outcome: "情绪曲线同步" },
  { id: "08", title: "渲染输出", caption: "多分辨率 / 多平台", outcome: "交付矩阵与 QC" },
  { id: "09", title: "协同评审", caption: "评论 / 版本 / 任务", outcome: "团队并行创作" },
  { id: "10", title: "数据分析", caption: "成本 / 效率 / 质量", outcome: "生产闭环优化" }
];

export const systemStatus = [
  { label: "GPU 渲染节点", value: "12" },
  { label: "在线项目", value: "28" },
  { label: "队列中镜头", value: "174" }
];