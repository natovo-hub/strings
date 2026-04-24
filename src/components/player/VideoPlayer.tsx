"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Video } from "@/types"

interface VideoPlayerProps {
  video: Video
}

export default function VideoPlayer({ video }: VideoPlayerProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={video.id}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.4 }}
        className="w-full"
      >
        <div className="relative rounded-2xl overflow-hidden bg-neutral-900 aspect-video shadow-2xl">
          {!isLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-neutral-900">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-7 h-7 border-2 border-white/20 border-t-white/60 rounded-full"
              />
            </div>
          )}
          <video
            src={video.video_url}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-cover"
            onLoadedData={() => setIsLoaded(true)}
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-3 px-1"
        >
          <h3 className="text-white text-lg font-medium leading-snug">{video.title}</h3>
          {video.description && (
            <p className="text-white/40 text-sm mt-1 leading-relaxed">{video.description}</p>
          )}
          {video.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {video.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full text-xs bg-white/8 text-white/50"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
