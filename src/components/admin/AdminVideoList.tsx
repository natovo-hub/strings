"use client"

import { MOODS } from "@/lib/moods"
import { getDemosByMood } from "@/lib/demos"

const ALL_MOODS_DEMOS = MOODS.flatMap((m) =>
  getDemosByMood(m.id).map((v) => ({ ...v, mood: m }))
).filter((v, i, arr) => arr.findIndex((x) => x.id === v.id) === i)

export default function AdminVideoList() {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <p className="text-white/30 text-xs tracking-widest uppercase">Library</p>
        <span className="text-white/20 text-xs">{ALL_MOODS_DEMOS.length} demo videos</span>
      </div>
      <div className="space-y-2">
        {ALL_MOODS_DEMOS.map((video) => (
          <div
            key={video.id}
            className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5"
          >
            <div className={`
              w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg
              bg-gradient-to-br ${video.mood.gradient}
            `}>
              {video.mood.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{video.title}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-white/30 text-xs">{video.mood.label}</span>
                {video.tags.slice(0, 2).map((t) => (
                  <span key={t} className="text-white/20 text-xs">· #{t}</span>
                ))}
              </div>
            </div>
            <span className="text-white/15 text-xs flex-shrink-0">demo</span>
          </div>
        ))}
      </div>
    </div>
  )
}
