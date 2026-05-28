"use client";

import { motion } from "framer-motion";
import { Bell, CircleDot, Command, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { AI_PROVIDER_LABELS } from "@/lib/ai";
import { navigation, systemStatus } from "@/lib/navigation";
import { useStudioStore } from "@/stores/use-studio-store";

function currentTitle(pathname: string) {
  return navigation.find((item) => item.href === pathname)?.title ?? "Dashboard";
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const aiProvider = useStudioStore((state) => state.aiProvider);
  const localAiModel = useStudioStore((state) => state.localAiModel);
  const openAiModel = useStudioStore((state) => state.openAiModel);
  const currentModel = aiProvider === "local" ? localAiModel : openAiModel;

  return (
    <div className="min-h-screen px-4 pb-6 pt-4 lg:px-6">
      <div className="mx-auto grid max-w-[1800px] gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="panel-strong hidden min-h-[calc(100vh-2rem)] flex-col justify-between p-5 lg:flex">
          <div className="space-y-6">
            <div className="space-y-2 rounded-[28px] border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/20 text-accent shadow-glow">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold">FilmFlow AI</p>
                  <p className="text-xs text-white/45">AI Video OS</p>
                </div>
              </div>
              <p className="text-sm leading-6 text-white/60">
                企业级 AI 视频工业工作流平台，贯通创意、分镜、生成、编辑、包装与交付。
              </p>
            </div>

            <nav className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-start gap-3 rounded-[22px] border px-4 py-3 transition ${
                      active
                        ? "border-accent/40 bg-accent/14 text-white shadow-glow"
                        : "border-white/0 bg-white/[0.03] text-white/62 hover:border-white/10 hover:bg-white/[0.05]"
                    }`}
                  >
                    <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-2xl bg-white/[0.05]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="space-y-1">
                      <span className="block text-sm font-medium text-white">{item.title}</span>
                      <span className="block text-xs text-white/45">{item.summary}</span>
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 rounded-[28px] border border-white/10 bg-white/[0.035] p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-white">系统状态</p>
              <span className="chip border-signal/30 bg-signal/10 text-signal">
                <CircleDot className="h-3 w-3" />
                Online
              </span>
            </div>
            <div className="space-y-3">
              {systemStatus.map((item) => (
                <div key={item.label} className="flex items-center justify-between text-sm text-white/64">
                  <span>{item.label}</span>
                  <span className="font-display text-base text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div className="space-y-4">
          <header className="panel px-4 py-4 lg:px-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="eyebrow">AI Video Industrial Suite</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-2xl font-semibold tracking-tight text-white lg:text-3xl">
                    {currentTitle(pathname)}
                  </h1>
                  <span className="chip">创意 / 分镜 / 生成 / 编辑 / 交付</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <label className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.045] px-4 py-3 text-sm text-white/50 sm:min-w-[260px]">
                  <Search className="h-4 w-4" />
                  <span>搜索项目、镜头、Prompt、评论</span>
                </label>
                <div className="flex items-center gap-2">
                  <span className="chip">
                    <Command className="h-3.5 w-3.5" />
                    AI Director
                  </span>
                  <span className="chip border-white/10 bg-white/[0.05] text-white/78">
                    {AI_PROVIDER_LABELS[aiProvider]} / {currentModel}
                  </span>
                  <span className="chip border-accent/30 bg-accent/10 text-accent">
                    <CircleDot className="h-3.5 w-3.5" />
                    Render Queue Active
                  </span>
                  <button className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.045] text-white/70 transition hover:bg-white/[0.08]">
                    <Bell className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {navigation.map((item) => {
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`whitespace-nowrap rounded-full border px-3 py-2 text-sm transition ${
                      active
                        ? "border-accent/40 bg-accent/14 text-white"
                        : "border-white/10 bg-white/[0.04] text-white/65"
                    }`}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </div>
          </header>

          <motion.main
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {children}
          </motion.main>
        </div>
      </div>
    </div>
  );
}