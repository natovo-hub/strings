export type Mood = "chill" | "happy" | "productive" | "energy" | "romantic" | "sleep"

export interface Video {
  id: string
  title: string
  description: string | null
  video_url: string
  thumbnail_url: string | null
  moods: Mood[]
  tags: string[]
  created_at: string
  created_by: string | null
}

export interface MoodConfig {
  id: Mood
  label: string
  emoji: string
  gradient: string
  description: string
  bubbleColor: string
  bubbleGlow: string
  floatDuration: number
  floatDelay: number
  bubbleSize: number
}
