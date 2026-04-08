"use client";

import { useState, useRef } from "react";
import { VideoData } from "@/lib/types";
import { PLACEHOLDERS, PlaceholderVideo } from "@/lib/placeholders";
import InputPanel from "./InputPanel";
import PreviewArea from "./PreviewArea";

const DEFAULT_VIDEO_DATA: VideoData = {
  thumbnailUrl: null,
  title: "Your Amazing Video Title Goes Right Here",
  channelName: "Your Channel",
  channelIconUrl: null,
  views: "124K",
  age: "2 days ago",
  duration: "12:34",
  verified: false,
};

export default function PackagingClient() {
  const [isDark, setIsDark] = useState(false);
  const [videoData, setVideoData] = useState<VideoData>(DEFAULT_VIDEO_DATA);
  const [placeholders, setPlaceholders] = useState<PlaceholderVideo[]>(PLACEHOLDERS);
  const [topic, setTopic] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleTopicSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = topic.trim();
    if (!q) return;
    setIsSearching(true);
    setSearchError(null);
    try {
      const res = await fetch(`/api/youtube-search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Search failed");
      if (data.videos.length === 0) throw new Error("No videos found for this topic");
      setPlaceholders(data.videos);
      setActiveTopic(q);
    } catch (err: any) {
      setSearchError(err.message);
    } finally {
      setIsSearching(false);
    }
  }

  function handleReset() {
    setPlaceholders(PLACEHOLDERS);
    setActiveTopic(null);
    setTopic("");
    setSearchError(null);
    inputRef.current?.focus();
  }

  const bg = isDark ? "#0f0f0f" : "#ffffff";
  const border = isDark ? "#3f3f3f" : "#e5e5e5";
  const text = isDark ? "#f1f1f1" : "#0f0f0f";
  const secondary = isDark ? "#aaaaaa" : "#606060";
  const panelBg = isDark ? "#212121" : "#f9f9f9";

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: bg,
        color: text,
        fontFamily: "Roboto, Arial, sans-serif",
        transition: "background 0.2s, color 0.2s",
      }}
    >
      {/* ─── Header ────────────────────────────────────────── */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          height: 56,
          borderBottom: `1px solid ${border}`,
          background: bg,
          position: "sticky",
          top: 0,
          zIndex: 50,
          flexShrink: 0,
        }}
      >
        {/* Left: Logo + app name */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            {/* YouTube play button icon */}
            <svg height="22" viewBox="0 0 28 20" fill="none">
              <path
                d="M27.4 3.1A3.5 3.5 0 0 0 25 .6C22.8 0 14 0 14 0S5.2 0 3 .6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9A3.5 3.5 0 0 0 3 19.4C5.2 20 14 20 14 20s8.8 0 11-.6a3.5 3.5 0 0 0 2.4-2.5C28 14.7 28 10 28 10s0-4.7-.6-6.9z"
                fill="#FF0000"
              />
              <path d="M11.2 14.3L18.5 10l-7.3-4.3v8.6z" fill="white" />
            </svg>
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: text,
                letterSpacing: "-0.5px",
                fontFamily: "Roboto, Arial, sans-serif",
              }}
            >
              YouTube
            </span>
          </div>

          {/* Divider */}
          <div
            style={{
              width: 1,
              height: 18,
              background: border,
            }}
          />

          {/* App badge */}
          <span
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: secondary,
              fontFamily: "Roboto, Arial, sans-serif",
            }}
          >
            Packaging Viewer
          </span>
        </div>

        {/* Right: Dark mode toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 12, color: secondary, fontFamily: "Roboto, Arial, sans-serif" }}>
            {isDark ? "Dark" : "Light"}
          </span>
          <button
            onClick={() => setIsDark(!isDark)}
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              border: "none",
              background: "transparent",
              color: text,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </header>

      {/* ─── Main layout ───────────────────────────────────── */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden", minHeight: 0 }}>
        {/* Left: Input panel */}
        <aside
          style={{
            width: 360,
            flexShrink: 0,
            borderRight: `1px solid ${border}`,
            background: panelBg,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Topic search section */}
          <div
            style={{
              padding: "14px 16px 12px",
              borderBottom: `1px solid ${border}`,
              flexShrink: 0,
            }}
          >
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: secondary,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                margin: "0 0 8px",
                fontFamily: "Roboto, Arial, sans-serif",
              }}
            >
              Competitor Context
            </p>
            <form onSubmit={handleTopicSearch} style={{ display: "flex", gap: 6 }}>
              <input
                ref={inputRef}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. dropshipping, Claude code…"
                disabled={isSearching}
                style={{
                  flex: 1,
                  height: 34,
                  padding: "0 10px",
                  borderRadius: 6,
                  border: `1px solid ${border}`,
                  background: bg,
                  color: text,
                  fontSize: 13,
                  fontFamily: "Roboto, Arial, sans-serif",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                disabled={isSearching || !topic.trim()}
                style={{
                  height: 34,
                  padding: "0 12px",
                  borderRadius: 6,
                  border: "none",
                  background: "#ff0000",
                  color: "#fff",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: isSearching || !topic.trim() ? "not-allowed" : "pointer",
                  opacity: isSearching || !topic.trim() ? 0.6 : 1,
                  fontFamily: "Roboto, Arial, sans-serif",
                  flexShrink: 0,
                }}
              >
                {isSearching ? "…" : "Search"}
              </button>
            </form>

            {/* Status line */}
            <div style={{ marginTop: 6, minHeight: 18 }}>
              {searchError && (
                <p style={{ fontSize: 12, color: "#e53935", margin: 0, fontFamily: "Roboto, Arial, sans-serif" }}>
                  {searchError}
                </p>
              )}
              {!searchError && activeTopic && (
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <p style={{ fontSize: 12, color: secondary, margin: 0, fontFamily: "Roboto, Arial, sans-serif" }}>
                    Showing top {placeholders.length} videos for{" "}
                    <strong style={{ color: text }}>&quot;{activeTopic}&quot;</strong>
                  </p>
                  <button
                    onClick={handleReset}
                    style={{
                      fontSize: 11,
                      color: secondary,
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                      textDecoration: "underline",
                      fontFamily: "Roboto, Arial, sans-serif",
                    }}
                  >
                    reset
                  </button>
                </div>
              )}
              {!searchError && !activeTopic && (
                <p style={{ fontSize: 12, color: secondary, margin: 0, fontFamily: "Roboto, Arial, sans-serif" }}>
                  Search a topic to see real competitor videos
                </p>
              )}
            </div>
          </div>

          <InputPanel videoData={videoData} onChange={setVideoData} isDark={isDark} />
        </aside>

        {/* Right: Preview area */}
        <main
          style={{
            flex: 1,
            overflow: "auto",
            background: bg,
          }}
        >
          <PreviewArea videoData={videoData} isDark={isDark} placeholders={placeholders} />
        </main>
      </div>
    </div>
  );
}

// ─── Icons ────────────────────────────────────────────────────────────────────

function SunIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
