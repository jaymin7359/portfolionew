import Image from "next/image";
import { cn } from "@/lib/cn";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 5.2 27.2 25.8H4.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Avatar({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-block overflow-hidden rounded-[22%] bg-neutral-200 shadow-[0_6px_16px_rgba(0,0,0,0.16)] ring-1 ring-black/10",
        className,
      )}
    >
      <Image
        src="/portrait.jpg"
        alt=""
        fill
        sizes="160px"
        priority
        className="object-cover"
      />
    </span>
  );
}

export function StreetMap() {
  const blocks = [
    [18, 24, 78, 46],
    [112, 22, 54, 40],
    [250, 18, 86, 52],
    [360, 28, 70, 38],
    [470, 20, 92, 48],
    [20, 118, 64, 52],
    [168, 124, 90, 44],
    [360, 130, 58, 60],
    [500, 118, 80, 42],
    [28, 250, 96, 50],
    [200, 258, 70, 46],
    [390, 246, 110, 58],
    [530, 260, 72, 40],
  ];

  return (
    <svg
      viewBox="0 0 640 360"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="640" height="360" fill="#e6e6ea" />
      <path
        d="M-20 250C70 230 120 290 210 270c90-22 120-90 210-70 70 16 120-30 250-10"
        fill="none"
        stroke="#d5dee6"
        strokeWidth="22"
      />
      <rect x="286" y="36" width="128" height="78" rx="4" fill="#e1e8dc" />
      {blocks.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="2" fill="#dedee3" />
      ))}
      <g stroke="#f7f7f8" strokeWidth="11" fill="none">
        <path d="M0 96H640" />
        <path d="M0 188H640" />
        <path d="M0 292H640" />
        <path d="M104 0V360" />
        <path d="M248 0V360" />
        <path d="M430 0V360" />
        <path d="M560 0V360" />
      </g>
      <g stroke="#eeeef1" strokeWidth="3.5" fill="none">
        <path d="M0 48H640" />
        <path d="M0 142H640" />
        <path d="M0 236H640" />
        <path d="M0 330H640" />
        <path d="M48 0V360" />
        <path d="M176 0V360" />
        <path d="M330 0V360" />
        <path d="M498 0V360" />
      </g>
      <g transform="translate(318 168)">
        <circle r="16" fill="#111" opacity="0.12" className="pin-pulse" />
        <path
          d="M0 2C0 2-13-8-13-19a13 13 0 1 1 26 0C13-8 0 2 0 2Z"
          fill="#161618"
        />
        <circle cy="-19" r="4.5" fill="#ff4d12" />
      </g>
    </svg>
  );
}

export function Book() {
  return (
    <div className="book" aria-hidden="true">
      <div className="book-pages" />
      <div className="book-cover">
        <span className="book-title">
          agentic
          <br />
          systems
        </span>
        <span className="book-author">LangGraph · RAG</span>
      </div>
    </div>
  );
}

export function ChatPoster() {
  return (
    <div className="flex h-full flex-col bg-[#1c1c1f] p-3 text-left text-white">
      <div className="mb-2 flex items-center gap-1.5">
        <span className="size-1.5 rounded-full bg-[#ff4d12]" />
        <span className="text-[10px] tracking-tight text-white/55">Chat</span>
      </div>
      <div className="ml-auto max-w-[86%] rounded-2xl rounded-br-sm bg-white/10 px-2 py-1.5 text-[10px] leading-snug">
        Where is the deposit clause?
      </div>
      <div className="mt-1.5 max-w-[90%] rounded-2xl rounded-bl-sm bg-white px-2 py-1.5 text-[10px] leading-snug text-black">
        Section 4.2 — source attached.
      </div>
    </div>
  );
}

export function SqlPoster() {
  return (
    <div className="flex h-full flex-col bg-[#f7f1e8] p-3 text-left">
      <div className="text-[10px] font-semibold tracking-tight text-[#9a6a48]">
        Text → SQL
      </div>
      <pre className="mt-2 font-mono text-[9px] leading-relaxed text-[#2a2118]">
        {`SELECT id
FROM docs`}
      </pre>
      <div className="mt-auto h-1.5 w-10 rounded-full bg-[#ff4d12]" />
    </div>
  );
}

export function VisionPoster() {
  return (
    <div className="relative h-full bg-gradient-to-br from-[#4a3428] via-[#1c1412] to-[#0e0d0f]">
      <div className="absolute left-[16%] top-[20%] h-[42%] w-[40%] rounded-md border border-[#ff4d12]">
        <span className="absolute -top-3 left-0 bg-[#ff4d12] px-1 text-[8px] font-medium text-white">
          object · 0.95
        </span>
      </div>
      <div className="absolute right-[12%] bottom-[18%] h-[30%] w-[28%] rounded-md border border-white/80">
        <span className="absolute -top-3 left-0 bg-white px-1 text-[8px] font-medium text-black">
          object · 0.91
        </span>
      </div>
    </div>
  );
}

export function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6A4.6 4.6 0 0 1 6 6.3a4.3 4.3 0 0 1 .1-3.2s1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0C17.9 2.8 19 3.1 19 3.1a4.3 4.3 0 0 1 .1 3.2 4.6 4.6 0 0 1 1.2 3.2c0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5ZM3.5 9h3V21h-3V9Zm5.5 0h2.9v1.6h.04c.4-.76 1.4-1.56 2.88-1.56 3.08 0 3.65 2.03 3.65 4.67V21h-3v-5.2c0-1.24-.02-2.83-1.73-2.83-1.73 0-2 1.35-2 2.74V21h-3V9Z" />
    </svg>
  );
}

export function posterFor(id: string) {
  if (id === "sql") return <SqlPoster />;
  if (id === "vision") return <VisionPoster />;
  if (id === "chatbot" || id === "rag") return <ChatPoster />;
  return null;
}
