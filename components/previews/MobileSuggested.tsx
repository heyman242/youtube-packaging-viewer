import { VideoData } from "@/lib/types";
import { PlaceholderVideo } from "@/lib/placeholders";
import {
  ytColors,
  DurationBadge,
  ChannelIcon,
  CheckBadge,
  PlaceholderThumbnail,
  EmptyThumbnail,
} from "./shared";

interface Props {
  videoData: VideoData;
  isDark: boolean;
  placeholders: PlaceholderVideo[];
}

export default function MobileSuggested({ videoData, isDark, placeholders: allPlaceholders }: Props) {
  const c = ytColors(isDark);
  const placeholders = allPlaceholders.slice(0, 16);

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "16px 0 32px" }}>
      {/* Phone frame */}
      <div
        style={{
          width: 390,
          height: 760,
          border: `10px solid ${isDark ? "#2a2a2a" : "#1a1a1a"}`,
          borderRadius: 46,
          overflow: "hidden",
          position: "relative",
          background: c.bg,
          boxShadow: isDark
            ? "0 24px 80px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.05)"
            : "0 24px 80px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Status bar */}
        <div
          style={{
            background: "#0a0a0a",
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 600, color: "#f1f1f1", fontFamily: "Roboto, Arial, sans-serif" }}>
            9:41
          </span>
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
              <rect x="0" y="8" width="3" height="4" rx="0.5" />
              <rect x="4.5" y="5" width="3" height="7" rx="0.5" />
              <rect x="9" y="2" width="3" height="10" rx="0.5" />
              <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" opacity="0.4" />
            </svg>
            <svg width="22" height="11" viewBox="0 0 22 11" fill="none">
              <rect x="0.5" y="0.5" width="18" height="10" rx="2" stroke="white" strokeWidth="1" />
              <rect x="2" y="2" width="13" height="7" rx="1" fill="white" />
              <path d="M19.5 3.5v4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Now Playing area — dark regardless of mode */}
        <div
          style={{
            background: "#0a0a0a",
            flexShrink: 0,
          }}
        >
          {/* Mini player thumbnail */}
          <div style={{ position: "relative", aspectRatio: "16/9", background: "#111" }}>
            {videoData.thumbnailUrl ? (
              <img
                src={videoData.thumbnailUrl}
                alt="Now playing"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.7 }}
              />
            ) : (
              <div style={{ width: "100%", height: "100%", background: "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="white" opacity="0.3">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            )}
            {/* Play overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "rgba(0,0,0,0.6)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
            {/* Progress bar */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: "rgba(255,255,255,0.2)" }}>
              <div style={{ width: "35%", height: "100%", background: "#ff0000" }} />
            </div>
          </div>

          {/* Playing video info */}
          <div style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: "#f1f1f1",
                  display: "-webkit-box",
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  margin: 0,
                  fontFamily: "Roboto, Arial, sans-serif",
                }}
              >
                {videoData.title || "Your video title"}
              </p>
              <span style={{ fontSize: 12, color: "#aaaaaa", fontFamily: "Roboto, Arial, sans-serif" }}>
                {videoData.channelName}
              </span>
            </div>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#aaaaaa">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#aaaaaa">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </div>
        </div>

        {/* Up Next section */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            scrollbarWidth: "none",
            background: c.bg,
          }}
        >
          {/* Up Next header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 14px 8px",
              borderBottom: `1px solid ${c.border}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: c.text, fontFamily: "Roboto, Arial, sans-serif" }}>
                Up next
              </span>
              <div
                style={{
                  fontSize: 11,
                  background: isDark ? "#3f3f3f" : "#e5e5e5",
                  color: c.secondary,
                  padding: "2px 8px",
                  borderRadius: 10,
                  fontFamily: "Roboto, Arial, sans-serif",
                }}
              >
                Autoplay
              </div>
            </div>
            <div
              style={{
                width: 32,
                height: 18,
                borderRadius: 9,
                background: "#065fd4",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 2,
                  right: 2,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: "white",
                }}
              />
            </div>
          </div>

          {/* User card — first in "up next" list */}
          <SuggestedUserCard videoData={videoData} isDark={isDark} />

          {/* Placeholder suggested cards */}
          {placeholders.map((p, i) => (
            <SuggestedPlaceholderCard key={i} data={p} isDark={isDark} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Suggested user card (compact horizontal) ─────────────────────────────────

function SuggestedUserCard({ videoData, isDark }: { videoData: VideoData; isDark: boolean }) {
  const c = ytColors(isDark);

  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        padding: "10px 14px",
        outline: `2px solid #ff0000`,
        outlineOffset: -2,
        background: isDark ? "rgba(255,0,0,0.06)" : "rgba(255,0,0,0.03)",
        position: "relative",
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          width: 160,
          height: 90,
          borderRadius: 6,
          overflow: "hidden",
          flexShrink: 0,
          position: "relative",
          background: isDark ? "#272727" : "#e5e5e5",
        }}
      >
        {videoData.thumbnailUrl ? (
          <img
            src={videoData.thumbnailUrl}
            alt="thumbnail"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          <EmptyThumbnail isDark={isDark} />
        )}
        <DurationBadge duration={videoData.duration} />
        {/* "Your Video" tag */}
        <div
          style={{
            position: "absolute",
            top: 4,
            left: 4,
            background: "#ff0000",
            color: "#fff",
            fontSize: 9,
            fontWeight: 700,
            padding: "1px 5px",
            borderRadius: 3,
            fontFamily: "Roboto, Arial, sans-serif",
            textTransform: "uppercase",
          }}
        >
          Your Video
        </div>
      </div>

      {/* Meta */}
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
        <p
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: c.text,
            lineHeight: 1.35,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            margin: 0,
            fontFamily: "Roboto, Arial, sans-serif",
          }}
        >
          {videoData.title || "Your video title"}
        </p>
        <div style={{ display: "flex", alignItems: "center" }}>
          <span style={{ fontSize: 12, color: c.secondary, fontFamily: "Roboto, Arial, sans-serif" }}>
            {videoData.channelName}
          </span>
          {videoData.verified && (
            <span style={{ color: c.secondary }}>
              <CheckBadge size={11} />
            </span>
          )}
        </div>
        <span style={{ fontSize: 12, color: c.secondary, fontFamily: "Roboto, Arial, sans-serif" }}>
          {videoData.views} views
        </span>
      </div>
    </div>
  );
}

// ─── Suggested placeholder card ───────────────────────────────────────────────

function SuggestedPlaceholderCard({ data, isDark }: { data: PlaceholderVideo; isDark: boolean }) {
  const c = ytColors(isDark);

  return (
    <div style={{ display: "flex", gap: 8, padding: "10px 14px" }}>
      {/* Thumbnail */}
      <div
        style={{
          width: 160,
          height: 90,
          borderRadius: 6,
          overflow: "hidden",
          flexShrink: 0,
          position: "relative",
        }}
      >
        <PlaceholderThumbnail data={data} />
        <DurationBadge duration={data.duration} />
      </div>

      {/* Meta */}
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
        <p
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: c.text,
            lineHeight: 1.35,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            margin: 0,
            fontFamily: "Roboto, Arial, sans-serif",
          }}
        >
          {data.title}
        </p>
        <span style={{ fontSize: 12, color: c.secondary, fontFamily: "Roboto, Arial, sans-serif" }}>
          {data.channel}
        </span>
        <span style={{ fontSize: 12, color: c.secondary, fontFamily: "Roboto, Arial, sans-serif" }}>
          {data.views} views
        </span>
      </div>
    </div>
  );
}
