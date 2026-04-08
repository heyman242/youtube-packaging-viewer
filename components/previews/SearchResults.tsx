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

const FILTER_LABELS = ["Relevance", "Upload date", "View count", "Rating"];
const TYPE_LABELS = ["Any time", "Today", "This week", "This month"];

export default function SearchResults({ videoData, isDark, placeholders: allPlaceholders }: Props) {
  const c = ytColors(isDark);
  const placeholders = allPlaceholders.slice(0, 15);

  const searchQuery = videoData.title
    ? videoData.title.split(" ").slice(0, 5).join(" ") + "..."
    : "Search results";

  return (
    <div
      style={{
        background: c.bg,
        color: c.text,
        fontFamily: "Roboto, Arial, sans-serif",
        minHeight: "100%",
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      {/* YouTube header with search */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "8px 16px",
          borderBottom: `1px solid ${c.border}`,
          gap: 16,
          background: c.bg,
          position: "sticky",
          top: 0,
          zIndex: 5,
        }}
      >
        {/* Hamburger + Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <svg width="16" height="12" viewBox="0 0 16 12" fill={c.text}>
            <rect y="0" width="16" height="2" rx="1" />
            <rect y="5" width="16" height="2" rx="1" />
            <rect y="10" width="16" height="2" rx="1" />
          </svg>
          <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
            <svg height="14" viewBox="0 0 28 20" fill="none">
              <path d="M27.4 3.1A3.5 3.5 0 0 0 25 .6C22.8 0 14 0 14 0S5.2 0 3 .6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9A3.5 3.5 0 0 0 3 19.4C5.2 20 14 20 14 20s8.8 0 11-.6a3.5 3.5 0 0 0 2.4-2.5C28 14.7 28 10 28 10s0-4.7-.6-6.9z" fill="#FF0000" />
              <path d="M11.2 14.3L18.5 10l-7.3-4.3v8.6z" fill="white" />
            </svg>
            <span style={{ fontSize: 13, fontWeight: 700, color: c.text, letterSpacing: "-0.3px" }}>
              YouTube
            </span>
          </div>
        </div>

        {/* Active search bar */}
        <div
          style={{
            flex: 1,
            maxWidth: 480,
            height: 34,
            border: `1px solid ${isDark ? "#555" : "#1a73e8"}`,
            borderRadius: "2px 0 0 2px",
            display: "flex",
            alignItems: "center",
            paddingLeft: 12,
            paddingRight: 12,
            background: c.bg,
            boxShadow: isDark ? "none" : "inset 0 1px 2px rgba(0,0,0,0.1)",
          }}
        >
          <span
            style={{
              fontSize: 13,
              color: c.text,
              flex: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              fontFamily: "Roboto, Arial, sans-serif",
            }}
          >
            {searchQuery}
          </span>
        </div>
        {/* Search button */}
        <div
          style={{
            height: 34,
            padding: "0 16px",
            background: c.surface,
            borderTop: `1px solid ${c.border}`,
            borderRight: `1px solid ${c.border}`,
            borderBottom: `1px solid ${c.border}`,
            borderLeft: "none",
            display: "flex",
            alignItems: "center",
            borderRadius: "0 2px 2px 0",
            flexShrink: 0,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill={c.secondary}>
            <path d="M15.5 14h-.79l-.28-.27A6.5 6.5 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
        </div>

        {/* Right user icon */}
        <div style={{ marginLeft: "auto", flexShrink: 0 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "#ff0000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Search filters */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 16px",
          borderBottom: `1px solid ${c.border}`,
          overflowX: "auto",
          scrollbarWidth: "none",
        }}
      >
        <span style={{ fontSize: 13, color: c.secondary, whiteSpace: "nowrap", fontFamily: "Roboto, Arial, sans-serif" }}>
          Filter by:
        </span>
        {[...FILTER_LABELS, ...TYPE_LABELS].map((label, i) => (
          <button
            key={label}
            style={{
              padding: "4px 12px",
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 500,
              whiteSpace: "nowrap",
              border: `1px solid ${c.border}`,
              background: "transparent",
              color: c.text,
              cursor: "pointer",
              fontFamily: "Roboto, Arial, sans-serif",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Result count */}
      <div style={{ padding: "12px 16px 4px" }}>
        <p style={{ fontSize: 13, color: c.secondary, margin: 0, fontFamily: "Roboto, Arial, sans-serif" }}>
          About 2,340,000 results
        </p>
      </div>

      {/* Search results list */}
      <div style={{ padding: "8px 16px 24px", maxWidth: 900 }}>
        {/* User's result — first */}
        <SearchUserResult videoData={videoData} isDark={isDark} />

        {/* Placeholder results */}
        {placeholders.map((p, i) => (
          <SearchPlaceholderResult key={i} data={p} isDark={isDark} />
        ))}
      </div>
    </div>
  );
}

// ─── Search result: user's video ──────────────────────────────────────────────

function SearchUserResult({ videoData, isDark }: { videoData: VideoData; isDark: boolean }) {
  const c = ytColors(isDark);

  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        marginBottom: 20,
        outline: `2px solid #ff0000`,
        outlineOffset: 4,
        borderRadius: 4,
        background: isDark ? "rgba(255,0,0,0.04)" : "rgba(255,0,0,0.02)",
        padding: 4,
        position: "relative",
      }}
    >
      {/* Your Video badge */}
      <div
        style={{
          position: "absolute",
          top: -10,
          left: 8,
          background: "#ff0000",
          color: "#fff",
          fontSize: 10,
          fontWeight: 700,
          padding: "1px 7px",
          borderRadius: 3,
          fontFamily: "Roboto, Arial, sans-serif",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        Your Video
      </div>

      {/* Thumbnail */}
      <div
        style={{
          width: 320,
          height: 180,
          borderRadius: 8,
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
      </div>

      {/* Meta */}
      <div style={{ flex: 1, minWidth: 0, padding: "4px 0" }}>
        <p
          style={{
            fontSize: 18,
            fontWeight: 400,
            color: c.text,
            lineHeight: 1.4,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            margin: "0 0 8px",
            fontFamily: "Roboto, Arial, sans-serif",
          }}
        >
          {videoData.title || "Your video title"}
        </p>

        {/* Views + age */}
        <p style={{ fontSize: 13, color: c.secondary, margin: "0 0 8px", fontFamily: "Roboto, Arial, sans-serif" }}>
          {videoData.views} views · {videoData.age}
        </p>

        {/* Channel row */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <ChannelIcon
            iconUrl={videoData.channelIconUrl}
            name={videoData.channelName}
            size={24}
            isDark={isDark}
          />
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ fontSize: 13, color: c.secondary, fontFamily: "Roboto, Arial, sans-serif" }}>
              {videoData.channelName}
            </span>
            {videoData.verified && (
              <span style={{ color: c.secondary }}>
                <CheckBadge size={12} />
              </span>
            )}
          </div>
        </div>

        {/* Description snippet */}
        <p
          style={{
            fontSize: 13,
            color: c.secondary,
            lineHeight: 1.5,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            margin: 0,
            fontFamily: "Roboto, Arial, sans-serif",
          }}
        >
          This is how your video description appears in search results. Make sure your first 1-2 sentences describe the video content clearly to improve CTR in search.
        </p>
      </div>
    </div>
  );
}

// ─── Search result: placeholder ───────────────────────────────────────────────

function SearchPlaceholderResult({ data, isDark }: { data: PlaceholderVideo; isDark: boolean }) {
  const c = ytColors(isDark);

  return (
    <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
      {/* Thumbnail */}
      <div
        style={{
          width: 320,
          height: 180,
          borderRadius: 8,
          overflow: "hidden",
          flexShrink: 0,
          position: "relative",
        }}
      >
        <PlaceholderThumbnail data={data} />
        <DurationBadge duration={data.duration} />
      </div>

      {/* Meta */}
      <div style={{ flex: 1, minWidth: 0, padding: "4px 0" }}>
        <p
          style={{
            fontSize: 18,
            fontWeight: 400,
            color: c.text,
            lineHeight: 1.4,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            margin: "0 0 8px",
            fontFamily: "Roboto, Arial, sans-serif",
          }}
        >
          {data.title}
        </p>

        <p style={{ fontSize: 13, color: c.secondary, margin: "0 0 8px", fontFamily: "Roboto, Arial, sans-serif" }}>
          {data.views} views · {data.age}
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <ChannelIcon iconBg={data.iconBg} initial={data.initial} name={data.channel} size={24} isDark={isDark} />
          <span style={{ fontSize: 13, color: c.secondary, fontFamily: "Roboto, Arial, sans-serif" }}>
            {data.channel}
          </span>
        </div>

        <p
          style={{
            fontSize: 13,
            color: c.secondary,
            lineHeight: 1.5,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            margin: 0,
            fontFamily: "Roboto, Arial, sans-serif",
          }}
        >
          Watch this video to learn about the topic in depth. New videos every week covering productivity, finance, and personal development strategies.
        </p>
      </div>
    </div>
  );
}
