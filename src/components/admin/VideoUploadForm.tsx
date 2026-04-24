"use client"

import { useState } from "react"
import { MOODS } from "@/lib/moods"
import { Mood } from "@/types"

export default function VideoUploadForm() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [videoUrl, setVideoUrl] = useState("")
  const [thumbnailUrl, setThumbnailUrl] = useState("")
  const [tags, setTags] = useState("")
  const [selectedMoods, setSelectedMoods] = useState<Mood[]>([])
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  function toggleMood(mood: Mood) {
    setSelectedMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title || !videoUrl || selectedMoods.length === 0) {
      setMessage("Title, video URL, and at least one mood are required.")
      setStatus("error")
      return
    }

    setStatus("loading")
    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          video_url: videoUrl,
          thumbnail_url: thumbnailUrl,
          moods: selectedMoods,
          tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        }),
      })

      if (!res.ok) throw new Error(await res.text())

      setStatus("success")
      setMessage("Video uploaded successfully!")
      setTitle("")
      setDescription("")
      setVideoUrl("")
      setThumbnailUrl("")
      setTags("")
      setSelectedMoods([])
    } catch (err) {
      setStatus("error")
      setMessage(err instanceof Error ? err.message : "Upload failed")
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <p className="text-white/30 text-xs tracking-widest uppercase">Upload new video</p>

      <div className="space-y-4">
        <Field label="Title *">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter video title"
            className="input"
          />
        </Field>

        <Field label="Description">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description"
            rows={3}
            className="input resize-none"
          />
        </Field>

        <Field label="Video URL *">
          <input
            type="url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="https://..."
            className="input"
          />
        </Field>

        <Field label="Thumbnail URL">
          <input
            type="url"
            value={thumbnailUrl}
            onChange={(e) => setThumbnailUrl(e.target.value)}
            placeholder="https://..."
            className="input"
          />
        </Field>

        <Field label="Tags (comma-separated)">
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="indie, acoustic, night"
            className="input"
          />
        </Field>

        <Field label="Moods *">
          <div className="flex flex-wrap gap-2">
            {MOODS.map((mood) => (
              <button
                key={mood.id}
                type="button"
                onClick={() => toggleMood(mood.id)}
                className={`
                  px-3 py-1.5 rounded-full text-sm font-medium transition-all
                  ${selectedMoods.includes(mood.id)
                    ? `bg-gradient-to-r ${mood.gradient} text-white`
                    : "bg-white/10 text-white/50 hover:bg-white/20"}
                `}
              >
                {mood.emoji} {mood.label}
              </button>
            ))}
          </div>
        </Field>
      </div>

      {message && (
        <p className={`text-sm ${status === "error" ? "text-red-400" : "text-green-400"}`}>
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-3 rounded-xl bg-white text-black font-semibold hover:bg-white/90 transition disabled:opacity-50"
      >
        {status === "loading" ? "Uploading..." : "Upload Video"}
      </button>
    </form>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-white/60 text-sm mb-1.5">{label}</label>
      {children}
    </div>
  )
}
