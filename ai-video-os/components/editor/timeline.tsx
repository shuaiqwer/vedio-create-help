"use client";

import { timelineTracks } from "@/lib/content";

export function Timeline({ zoom }: { zoom: number }) {
  const scale = Array.from({ length: 8 }, (_, index) => index * 2);

  return (
    <div className="rounded-[28px] border border-white/10 bg-[#090d14] p-4">
      <div className="flex min-w-[820px] items-center justify-between border-b border-white/8 pb-3 text-xs text-white/38">
        <div className="w-28">轨道</div>
        <div className="grid flex-1 grid-cols-8 gap-2 pl-3">
          {scale.map((item) => (
            <span key={item}>{`00:${String(item).padStart(2, "0")}`}</span>
          ))}
        </div>
      </div>

      <div className="mt-4 min-w-[820px] space-y-3">
        {timelineTracks.map((track) => (
          <div key={track.name} className="grid grid-cols-[112px_minmax(0,1fr)] items-center gap-3">
            <div className="rounded-[18px] border border-white/8 bg-white/[0.03] px-3 py-3 text-xs text-white/55">
              <p className="font-medium text-white">{track.name}</p>
              <p className="mt-1 text-white/35">{track.type}</p>
            </div>
            <div className="overflow-hidden rounded-[20px] border border-white/8 bg-white/[0.03] px-2 py-2">
              <div className="flex gap-2">
                {track.clips.map((clip) => (
                  <div
                    key={`${track.name}-${clip.title}`}
                    className="rounded-[14px] px-3 py-3 text-xs text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    style={{
                      width: `${clip.duration * 52 * zoom}px`,
                      minWidth: `${clip.duration * 52 * zoom}px`,
                      background: `linear-gradient(135deg, ${clip.accent}, rgba(255,255,255,0.08))`
                    }}
                  >
                    <p className="font-medium">{clip.title}</p>
                    <p className="mt-1 text-white/80">{clip.duration}s</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}