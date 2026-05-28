import type { Panel } from "@/lib/content";

export function SectionCard({ panel }: { panel: Panel }) {
  return (
    <article className="panel h-full p-5 lg:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{panel.badge}</p>
          <h3 className="mt-3 font-display text-xl font-semibold text-white">{panel.title}</h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/58">{panel.subtitle}</p>
        </div>
        <span className="chip">{panel.badge}</span>
      </div>

      <div className="mt-5 space-y-3 text-sm text-white/72">
        {panel.lines.map((line) => (
          <div key={line} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
            {line}
          </div>
        ))}
      </div>

      {panel.footer ? <p className="mt-5 text-sm leading-6 text-white/45">{panel.footer}</p> : null}
    </article>
  );
}