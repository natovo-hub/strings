import Link from "next/link"
import VideoUploadForm from "@/components/admin/VideoUploadForm"
import AdminVideoList from "@/components/admin/AdminVideoList"

export default function AdminPage() {
  return (
    <div className="h-full flex flex-col bg-[#100d18]">
      <div className="pt-safe flex-shrink-0" />

      {/* Header */}
      <header className="flex-shrink-0 px-4 py-4">
        <div className="flex items-start gap-3">
          <Link
            href="/"
            className="mt-1 w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition active:scale-90"
            style={{ background: "rgba(255,255,255,0.06)", color: "rgba(240,236,232,0.45)" }}
            aria-label="Back"
          >
            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1
              className="font-display leading-tight"
              style={{ fontSize: "1.55rem", fontWeight: 400, color: "#f0ece8" }}
            >
              Nana&apos;s Studio 🎼
            </h1>
            <p
              className="mt-0.5 font-display"
              style={{ fontSize: "0.95rem", fontStyle: "italic", color: "rgba(240,236,232,0.45)", fontWeight: 300 }}
            >
              Add a new song for Babe 🎋
            </p>
          </div>
        </div>
      </header>

      {/* Divider */}
      <div className="mx-4 flex-shrink-0" style={{ height: 1, background: "rgba(255,255,255,0.07)" }} />

      {/* Content */}
      <main className="flex-1 overflow-y-auto scroll-ios no-scrollbar px-4 pb-8 space-y-8 pt-5">
        <AdminVideoList />
        <VideoUploadForm />
      </main>

      <div className="pb-safe flex-shrink-0" />
    </div>
  )
}
