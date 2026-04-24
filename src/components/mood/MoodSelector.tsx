"use client"

import { motion } from "framer-motion"
import { MOODS } from "@/lib/moods"
import { Mood } from "@/types"

interface MoodSelectorProps {
  selected: Mood | null
  onSelect: (mood: Mood) => void
}

export default function MoodSelector({ selected, onSelect }: MoodSelectorProps) {
  return (
    <div className="w-full">
      <h2 className="text-center text-2xl font-light text-white/80 mb-8 tracking-wide">
        How are you feeling?
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
        {MOODS.map((mood, i) => (
          <motion.button
            key={mood.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(mood.id)}
            className={`
              relative rounded-2xl p-5 text-left transition-all duration-300
              bg-gradient-to-br ${mood.gradient}
              ${selected === mood.id
                ? "ring-2 ring-white ring-offset-2 ring-offset-black shadow-xl"
                : "opacity-75 hover:opacity-100"}
            `}
          >
            <span className="text-3xl block mb-2">{mood.emoji}</span>
            <span className="text-white font-semibold block">{mood.label}</span>
            <span className="text-white/70 text-xs">{mood.description}</span>
            {selected === mood.id && (
              <motion.div
                layoutId="selected-ring"
                className="absolute inset-0 rounded-2xl ring-2 ring-white"
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
