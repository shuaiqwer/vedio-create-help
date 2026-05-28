import {
  assistantActions,
  coreModules,
  dashboardMetrics,
  reviewFeed,
  shotLibrary
} from "@/lib/content";
import { workflowRail } from "@/lib/navigation";

export function DashboardView() {
  return (
    <div className="space-y-6">
      <section className="panel-strong p-6 lg:p-8">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow">AI Command Center</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white lg:text-5xl">
              从创意到交付，在一个控制台里掌控整条视频生产线
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/58 lg:text-base">
              用导演视角查看项目进度、镜头产能、协同反馈与 AI 建议，让团队对内容质量、节奏和交付窗口保持同频。
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="chip">导演总览</span>
            <span className="chip">镜头队列</span>
            <span className="chip">评审反馈</span>
            <span className="chip border-accent/30 bg-accent/10 text-accent">AI 调度建议</span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {dashboardMetrics.map((metric) => (
            <div key={metric.label} className="metric-card">
              <p className="text-sm text-white/45">{metric.label}</p>
              <p className="mt-3 font-display text-3xl font-semibold text-white">{metric.value}</p>
              <p className="mt-2 text-sm leading-6 text-white/55">{metric.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 2xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <div className="panel p-5 lg:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Workflow Rail</p>
                <h3 className="mt-2 panel-title">工业流程总览</h3>
              </div>
              <span className="chip">10 Stage Pipeline</span>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {workflowRail.map((step) => (
                <article key={step.id} className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs uppercase tracking-[0.24em] text-white/35">{step.id}</span>
                    <span className="chip">{step.outcome}</span>
                  </div>
                  <h4 className="mt-4 font-display text-xl font-semibold text-white">{step.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-white/55">{step.caption}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="panel p-5 lg:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Module Stack</p>
                <h3 className="mt-2 panel-title">核心能力矩阵</h3>
              </div>
              <span className="chip">6 Core Modules</span>
            </div>

            <div className="mt-6 grid gap-4 xl:grid-cols-2">
              {coreModules.map((module) => (
                <article key={module.title} className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow">{module.badge}</p>
                      <h4 className="mt-2 font-display text-xl font-semibold text-white">{module.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-white/55">{module.subtitle}</p>
                    </div>
                    <span className="chip">{module.badge}</span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-white/68">
                    {module.lines.map((line) => (
                      <div key={line} className="rounded-2xl bg-white/[0.04] px-3 py-2">
                        {line}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="panel p-5 lg:p-6">
            <p className="eyebrow">AI Director</p>
            <h3 className="mt-2 panel-title">建议中的创意方向</h3>
            <div className="mt-5 space-y-3">
              {assistantActions.map((action) => (
                <article key={action.title} className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-medium text-white">{action.title}</h4>
                    <span className="chip border-accent/30 bg-accent/10 text-accent">{action.score}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-white/58">{action.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="panel p-5 lg:p-6">
            <p className="eyebrow">Shot Queue</p>
            <h3 className="mt-2 panel-title">当前镜头排队</h3>
            <div className="mt-5 space-y-3">
              {shotLibrary.map((shot) => (
                <div key={shot.id} className="rounded-[22px] border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/68">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-white">{shot.title}</span>
                    <span className="chip">{shot.duration}</span>
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/35">{shot.id}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel p-5 lg:p-6">
            <p className="eyebrow">Review Feed</p>
            <h3 className="mt-2 panel-title">最新协同反馈</h3>
            <div className="mt-5 space-y-3">
              {reviewFeed.map((item) => (
                <article key={`${item.author}-${item.time}`} className="rounded-[22px] bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-white">{item.author}</span>
                    <span className="text-white/35">{item.time}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-white/58">{item.note}</p>
                </article>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}