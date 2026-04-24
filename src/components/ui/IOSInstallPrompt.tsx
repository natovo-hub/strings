"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function IOSInstallPrompt() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches
    const dismissed = sessionStorage.getItem("ios-prompt-dismissed")

    if (isIOS && !isStandalone && !dismissed) {
      const t = setTimeout(() => setShow(true), 2000)
      return () => clearTimeout(t)
    }
  }, [])

  function dismiss() {
    sessionStorage.setItem("ios-prompt-dismissed", "1")
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 20 }}
          className="fixed bottom-0 left-0 right-0 z-50 pb-safe"
        >
          <div className="mx-4 mb-4 bg-neutral-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-light text-xl flex-shrink-0">
                S
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium">Add Strings to Home Screen</p>
                <p className="text-white/50 text-xs mt-0.5">
                  Tap <span className="text-white/70">⎋ Share</span> then{" "}
                  <span className="text-white/70">"Add to Home Screen"</span>
                </p>
              </div>
              <button
                onClick={dismiss}
                className="text-white/30 hover:text-white/60 transition text-xl leading-none flex-shrink-0"
                aria-label="Dismiss"
              >
                ×
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
