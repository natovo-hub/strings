"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { MOODS } from "@/lib/moods"
import { getDemosByMood } from "@/lib/demos"
import BubbleSelector from "@/components/mood/BubbleSelector"
import { Mood, Video } from "@/types"

export default function WatchPage() {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null)
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null)
  const [queueIndex, setQueueIndex] = useState(0)

  const queue = selectedMood ? getDemosByMood(selectedMood) : []
  const activeMood = MOODS.find((m) => m.id === selectedMood)

  function pickMood(mood: Mood) {
    const videos = getDemosByMood(mood)
    setSelectedMood(mood)
    setQueueIndex(0)
    setCurrentVideo(videos[0] ?? null)
  }

  function pickVideo(video: Video, index: number) {
    setCurrentVideo(video)
    setQueueIndex(index)
  }

  return (
    <div className="h-full flex flex-col bg-[#100d18]">
      <div className="pt-safe flex-shrink-0" />

      {/* Header */}
      <header className="flex-shrink-0 flex items-center gap-3 px-4 py-3">
        <Link
          href="/"
          className="w-9 h-9 rounded-full flex items-center justify-center transition active:scale-90"
          style={{ background: "rgba(255,255,255,0.06)", color: "rgba(240,236,232,0.45)" }}
        >
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>

        <div className="flex-1 min-w-0">
          {activeMood ? (
            <div className="flex items-center gap-2">
              <span className="text-base">{activeMood.emoji}</span>
              <span
                className="font-display text-base"
                style={{ color: activeMood.bubbleColor, fontWeight: 500 }}
              >
                {activeMood.label}
              </span>
              <span style={{ color: "rgba(240,236,232,0.3)", fontSize: "0.8rem" }}>
                · {queue.length} {queue.length === 1 ? "song" : "songs"}
              </span>
            </div>
          ) : (
            <p
              className="font-display"
              style={{ color: "rgba(240,236,232,0.6)", fontSize: "1.1rem", fontWeight: 400, fontStyle: "italic" }}
            >
              What&apos;s the vibe?
            </p>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto scroll-ios no-scrollbar">
        <AnimatePresence mode="wait" initial={false}>
          {!selectedMood ? (
            <motion.div
              key="bubbles"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="h-full flex flex-col justify-center pb-4"
            >
              {/* Prompt */}
              <p
                className="text-center mb-6 px-4"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.5rem", fontWeight: 300, fontStyle: "italic", color: "rgba(240,236,232,0.45)" }}
              >
                Choose a feeling
              </p>
              <BubbleSelector onSelect={pickMood} />
            </motion.div>
          ) : (
            <motion.div
              key="player"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="px-4 pb-6"
            >
              {currentVideo && (
                <>
                  {/* Video */}
                  <div
                    className="relative rounded-2xl overflow-hidden aspect-video shadow-2xl"
                    style={{
                      background: "#0d0a14",
                      boxShadow: activeMood
                        ? `0 8px 48px ${activeMood.bubbleGlow}, 0 2px 8px rgba(0,0,0,0.5)`
                        : "0 8px 32px rgba(0,0,0,0.5)",
                    }}
                  >
                    <video
                      key={currentVideo.id}
                      src={currentVideo.video_url}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Now playing */}
                  <div className="mt-4 mb-5 px-1">
                    <h2
                      className="font-display"
                      style={{ fontSize: "1.45rem", fontWeight: 400, color: "#f0ece8", lineHeight: 1.2 }}
                    >
                      {currentVideo.title}
                    </h2>
                    {currentVideo.description && (
                      <p className="mt-1" style={{ fontSize: "0.875rem", color: "rgba(240,236,232,0.4)", fontStyle: "italic", fontFamily: "var(--font-cormorant)" }}>
                        {currentVideo.description}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {currentVideo.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full text-xs"
                          style={{ background: "rgba(255,255,255,0.06)", color: "rgba(240,236,232,0.40)" }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Queue */}
                  {queue.length > 1 && (
                    <div className="mb-6">
                      <p className="mb-3 px-1" style={{ fontSize: "0.65rem", letterSpacing: "0.12em", color: "rgba(240,236,232,0.25)", textTransform: "uppercase" }}>
                        Up next
                      </p>
                      <div className="space-y-2">
                        {queue.map((v, i) => (
                          <button
                            key={v.id}
                            onClick={() => pickVideo(v, i)}
                            className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-150"
                            style={{
                              background: v.id === currentVideo.id
                                ? `${activeMood?.bubbleColor}12`
                                : "rgba(255,255,255,0.04)",
                              border: `1px solid ${v.id === currentVideo.id
                                ? (activeMood ? activeMood.bubbleColor + "30" : "rgba(255,255,255,0.12)")
                                : "rgba(255,255,255,0.06)"}`,
                            }}
                          >
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                              style={{ background: activeMood ? `${activeMood.bubbleColor}25` : "rgba(255,255,255,0.1)" }}
                            >
                              {v.id === currentVideo.id ? (
                                <span style={{ color: activeMood?.bubbleColor, fontSize: "0.7rem" }}>♪</span>
                              ) : (
                                <span style={{ color: "rgba(240,236,232,0.3)", fontSize: "0.75rem" }}>{i + 1}</span>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p
                                className="text-sm truncate"
                                style={{ color: v.id === currentVideo.id ? "#f0ece8" : "rgba(240,236,232,0.6)", fontWeight: v.id === currentVideo.id ? 500 : 400 }}
                              >
                                {v.title}
                              </p>
                              <p className="text-xs truncate" style={{ color: "rgba(240,236,232,0.28)" }}>
                                {v.tags.join(" · ")}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Mood switcher strip */}
                  <div>
                    <p className="mb-3 px-1" style={{ fontSize: "0.65rem", letterSpacing: "0.12em", color: "rgba(240,236,232,0.25)", textTransform: "uppercase" }}>
                      Change mood
                    </p>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                      {MOODS.map((mood) => (
                        <button
                          key={mood.id}
                          onClick={() => pickMood(mood.id)}
                          className="flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm transition-all duration-150 active:scale-95"
                          style={
                            selectedMood === mood.id
                              ? { background: `${mood.bubbleColor}22`, border: `1px solid ${mood.bubbleColor}55`, color: mood.bubbleColor }
                              : { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,236,232,0.45)" }
                          }
                        >
                          {mood.emoji} {mood.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <div className="pb-safe flex-shrink-0" />
    </div>
  )
}
