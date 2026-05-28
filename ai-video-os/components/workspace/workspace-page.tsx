import { AppShell } from "@/components/chrome/app-shell";
import { SectionCard } from "@/components/workspace/section-card";
import type { WorkspaceContent } from "@/lib/content";
import type { ReactNode } from "react";

export function WorkspacePage({
  content,
  children
}: {
  content: WorkspaceContent;
  children?: ReactNode;
}) {
  return (
    <AppShell>
      <div className="space-y-6">
        <section className="panel-strong p-6 lg:p-8">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-3xl">
              <p className="eyebrow">{content.eyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white lg:text-5xl">
                {content.title}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/58 lg:text-base">
                {content.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {content.actionChips.map((chip) => (
                <span key={chip} className="chip">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {content.metrics.map((metric) => (
              <div key={metric.label} className="metric-card">
                <p className="text-sm text-white/45">{metric.label}</p>
                <p className="mt-3 font-display text-3xl font-semibold text-white">{metric.value}</p>
                <p className="mt-2 text-sm leading-6 text-white/55">{metric.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          {content.primaryPanels.map((panel) => (
            <SectionCard key={panel.title} panel={panel} />
          ))}
        </section>

        {children}

        <section className="grid gap-6 xl:grid-cols-2">
          {content.secondaryPanels.map((panel) => (
            <SectionCard key={panel.title} panel={panel} />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-3">
          {content.footerPanels.map((panel) => (
            <SectionCard key={panel.title} panel={panel} />
          ))}
        </section>
      </div>
    </AppShell>
  );
}