import Link from "next/link"

export default function Home() {
  return (
    <div className="h-full flex flex-col bg-[#080808]">
      <div className="pt-safe flex-shrink-0" />

      {/* Main content — editorial layout */}
      <div className="flex-1 flex flex-col justify-between px-6 py-10">

        {/* Top label */}
        <div className="rise">
          <p style={{
            fontFamily: "var(--font-inter)",
            fontSize: "0.6rem",
            letterSpacing: "0.22em",
            color: "rgba(242,237,228,0.3)",
            textTransform: "uppercase",
          }}>
            A personal concert by Nat
          </p>
        </div>

        {/* Center block */}
        <div>
          {/* Headline */}
          <h1
            className="rise-1 font-display text-cream"
            style={{
              fontSize: "clamp(5rem, 24vw, 9rem)",
              lineHeight: 0.92,
              letterSpacing: "0.02em",
              marginBottom: "1.5rem",
            }}
          >
            HI<br />BABE
          </h1>

          {/* Subtext */}
          <p
            className="rise-2"
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "0.8rem",
              fontWeight: 300,
              letterSpacing: "0.08em",
              color: "rgba(242,237,228,0.45)",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
            }}
          >
            A concert made just for you, by Nat
          </p>

          {/* Divider */}
          <div className="rise-3 rule mb-8" />

          {/* Enter button */}
          <div className="rise-4">
            <Link
              href="/watch"
              className="block w-full text-center transition-all duration-200 active:scale-[0.98]"
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "1.5rem",
                letterSpacing: "0.25em",
                color: "#080808",
                background: "#F2EDE4",
                padding: "18px 0",
                display: "block",
              }}
            >
              ENTER
            </Link>
          </div>
        </div>

        {/* Bottom — volume marker style */}
        <div className="rise-5 flex items-end justify-between">
          <p style={{
            fontFamily: "var(--font-inter)",
            fontSize: "0.6rem",
            letterSpacing: "0.15em",
            color: "rgba(242,237,228,0.2)",
            textTransform: "uppercase",
          }}>
            Strings — Vol. I
          </p>
          <p style={{
            fontFamily: "var(--font-inter)",
            fontSize: "0.6rem",
            letterSpacing: "0.15em",
            color: "rgba(242,237,228,0.2)",
            textTransform: "uppercase",
          }}>
            2026
          </p>
        </div>
      </div>

      {/* Studio access — very bottom, very subtle */}
      <div className="pb-safe flex-shrink-0">
        <div className="flex justify-center pb-5">
          <Link
            href="/admin"
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "0.6rem",
              letterSpacing: "0.12em",
              color: "rgba(242,237,228,0.14)",
              textTransform: "uppercase",
            }}
          >
            Nat&apos;s Studio
          </Link>
        </div>
      </div>
    </div>
  )
}
