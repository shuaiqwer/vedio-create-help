"use client";

import { useState } from "react";

import { storyboardShots } from "@/lib/content";

export function StoryboardView() {
  const [activeShot, setActiveShot] = useState(storyboardShots[1]);

  return (
    <div className="space-y-6">
      <section className="panel-strong p-6 lg:p-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow">AI Storyboard System</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white lg:text-5xl">
              像真正电影分镜系统一样编排镜头语言
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/58 lg:text-base">
              每一张分镜卡都是可执行镜头单元，包含镜头编号、景别、运镜方式、时长、预览视觉和生成 Prompt。
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="chip">景别体系</span>
            <span className="chip">运镜方式</span>
            <span className="chip">镜头时长</span>
            <span className="chip border-accent/30 bg-accent/10 text-accent">AI 预览图</span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {[
            ["分镜数量", `${storyboardShots.length}`],
            ["平均镜头时长", "2.8s"],
            ["一致性评分", "96"]
          ].map(([label, value]) => (
            <div key={label as string} className="metric-card">
              <p className="text-sm text-white/45">{label}</p>
              <p className="mt-3 font-display text-3xl font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 2xl:grid-cols-[1.4fr_0.95fr]">
        <div className="space-y-6">
          <div className="panel p-5 lg:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Shot Board</p>
                <h3 className="mt-2 panel-title">分镜卡片墙</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "全部镜头",
                  "推镜",
                  "拉镜",
                  "摇镜",
                  "长镜头",
                  "慢动作",
                  "快切"
                ].map((filter) => (
                  <span key={filter} className="chip">
                    {filter}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 xl:grid-cols-2">
              {storyboardShots.map((shot) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => setActiveShot(shot)}
                  className={`rounded-[28px] border p-4 text-left transition ${
                    activeShot.id === shot.id
                      ? "border-accent/40 bg-accent/10 shadow-glow"
                      : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]"
                  }`}
                >
                  <div
                    className="h-44 rounded-[22px] border border-white/10"
                    style={{
                      background: `linear-gradient(140deg, ${shot.palette}55, rgba(12,16,23,0.18)), radial-gradient(circle at 78% 18%, rgba(255,255,255,0.52), transparent 20%), linear-gradient(180deg, rgba(17,24,39,0.65) 0%, rgba(5,7,12,1) 100%)`
                    }}
                  />
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.24em] text-white/35">SHOT {shot.id}</p>
                      <h4 className="mt-2 font-display text-xl font-semibold text-white">{shot.title}</h4>
                    </div>
                    <span className="chip">{shot.duration}</span>
                  </div>
                  <div className="mt-4 grid gap-2 text-sm text-white/58">
                    <div className="rounded-2xl bg-white/[0.04] px-3 py-2">景别 / 焦段: {shot.lens}</div>
                    <div className="rounded-2xl bg-white/[0.04] px-3 py-2">运镜: {shot.movement}</div>
                    <div className="rounded-2xl bg-white/[0.04] px-3 py-2">画面说明: {shot.frame}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="panel p-5 lg:p-6">
            <p className="eyebrow">Continuity Grid</p>
            <h3 className="mt-2 panel-title">连续性与镜头节奏</h3>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {[
                ["角色一致性", "96 / 100", "服饰、姿态和面部特征稳定"],
                ["光影一致性", "92 / 100", "月面主光和边缘轮廓统一"],
                ["节奏张力", "88 / 100", "中段镜头可再压缩 0.4 秒"]
              ].map(([label, value, detail]) => (
                <div key={label as string} className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
                  <p className="text-sm text-white/45">{label}</p>
                  <p className="mt-2 font-display text-2xl font-semibold text-white">{value}</p>
                  <p className="mt-2 text-sm leading-6 text-white/52">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="panel p-5 lg:p-6">
            <p className="eyebrow">Shot Detail</p>
            <h3 className="mt-2 panel-title">当前分镜详情</h3>
            <div
              className="mt-5 h-60 rounded-[28px] border border-white/10"
              style={{
                background: `linear-gradient(140deg, ${activeShot.palette}55, rgba(12,16,23,0.12)), radial-gradient(circle at 78% 18%, rgba(255,255,255,0.5), transparent 18%), linear-gradient(180deg, rgba(17,24,39,0.65) 0%, rgba(5,7,12,1) 100%)`
              }}
            />
            <div className="mt-5 space-y-3 text-sm text-white/62">
              {[
                ["镜头编号", `SHOT-${activeShot.id}`],
                ["景别与焦段", activeShot.lens],
                ["运镜方式", activeShot.movement],
                ["镜头时长", activeShot.duration],
                ["Prompt", activeShot.prompt]
              ].map(([label, value]) => (
                <div key={label as string} className="rounded-[20px] border border-white/8 bg-white/[0.03] px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/35">{label}</p>
                  <p className="mt-2 leading-6 text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel p-5 lg:p-6">
            <p className="eyebrow">AI Director Notes</p>
            <h3 className="mt-2 panel-title">导演建议</h3>
            <div className="mt-5 space-y-3 text-sm leading-6 text-white/58">
              <div className="rounded-[22px] bg-white/[0.03] p-4">
                镜头 02 建议再延长 6 帧，给产品面罩反光更多停顿，强化高级感。
              </div>
              <div className="rounded-[22px] bg-white/[0.03] p-4">
                镜头 03 的悬浮转动速度可以降低 12%，让材质表现更从容。
              </div>
              <div className="rounded-[22px] bg-white/[0.03] p-4">
                镜头 05 片尾建议保留 8 帧无旁白留白，提升品牌记忆峰值。
              </div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}