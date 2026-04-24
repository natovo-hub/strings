"use client"

import { motion } from "framer-motion"
import { MOODS } from "@/lib/moods"
import { Mood } from "@/types"

interface BubbleSelectorProps {
  onSelect: (mood: Mood) => void
}

export default function BubbleSelector({ onSelect }: BubbleSelectorProps) {
  return (
    <div className="w-full px-4 py-2">
      {/* 2-column grid, staggered by offsetting every other row */}
      <div className="grid grid-cols-2 gap-y-2 gap-x-4">
        {MOODS.map((mood, i) => {
          const isRightCol = i % 2 === 1
          // Alternate row offset for organic floating feel
          const rowOffset = Math.floor(i / 2) % 2 === 1 ? (isRightCol ? -8 : 8) : 0

          return (
            <div
              key={mood.id}
              className="flex justify-center"
              style={{ marginTop: rowOffset }}
            >
              <motion.button
                aria-label={mood.label}
                onClick={() => onSelect(mood.id)}
                // Float animation — starts at y:0, no initial opacity change
                animate={{ y: [0, -14, 0] }}
                transition={{
                  y: {
                    repeat: Infinity,
                    duration: mood.floatDuration,
                    delay: mood.floatDelay,
                    ease: "easeInOut",
                  },
                }}
                whileHover={{
                  scale: 1.12,
                  transition: { type: "spring", stiffness: 350, damping: 18 },
                }}
                whileTap={{ scale: 0.93 }}
                style={{ width: mood.bubbleSize, height: mood.bubbleSize }}
                className="relative rounded-full flex flex-col items-center justify-center gap-1.5 cursor-pointer"
              >
                {/* Bubble shell */}
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    inset: 0,
                    background: `radial-gradient(circle at 38% 35%, ${mood.bubbleColor}38, ${mood.bubbleColor}18)`,
                    border: `1.5px solid ${mood.bubbleColor}55`,
                    boxShadow: `0 0 28px ${mood.bubbleGlow}, inset 0 1px 0 ${mood.bubbleColor}30`,
                  }}
                  whileHover={{
                    boxShadow: `0 0 48px ${mood.bubbleGlow}, 0 0 80px ${mood.bubbleColor}20, inset 0 1px 0 ${mood.bubbleColor}40`,
                  }}
                />

                {/* Inner content */}
                <span className="relative text-3xl leading-none select-none" style={{ fontSize: mood.bubbleSize * 0.3 }}>
                  {mood.emoji}
                </span>
                <span
                  className="relative font-display text-center leading-none"
                  style={{
                    color: mood.bubbleColor,
                    fontSize: mood.bubbleSize * 0.135,
                    fontWeight: 500,
                    letterSpacing: "0.01em",
                  }}
                >
                  {mood.label}
                </span>
              </motion.button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
