import { VideoData } from "@/lib/types";
import { PlaceholderVideo } from "@/lib/placeholders";
import {
  ytColors,
  DurationBadge,
  ChannelIcon,
  CheckBadge,
  PlaceholderThumbnail,
  EmptyThumbnail,
  YourVideoBadge,
} from "./shared";

interface Props {
  videoData: VideoData;
  isDark: boolean;
  placeholders: PlaceholderVideo[];
}

const FILTER_CHIPS = [
  "All", "Gaming", "Music", "Live", "Podcasts", "Tech", "Education",
  "Vlogs", "Cooking", "Travel", "Finance", "Comedy",
];

// 16 total cards: user card at index 6 (row 2, col 3 in 4-col grid = center area)
const USER_CARD_INDEX = 6;
const TOTAL_CARDS = 16;

export default function DesktopHome({ videoData, isDark, placeholders }: Props) {
  const c = ytColors(isDark);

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
      {/* Mini YouTube header */}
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
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
          <svg height="14" viewBox="0 0 28 20" fill="none">
            <path
              d="M27.4 3.1A3.5 3.5 0 0 0 25 .6C22.8 0 14 0 14 0S5.2 0 3 .6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9A3.5 3.5 0 0 0 3 19.4C5.2 20 14 20 14 20s8.8 0 11-.6a3.5 3.5 0 0 0 2.4-2.5C28 14.7 28 10 28 10s0-4.7-.6-6.9z"
              fill="#FF0000"
            />
            <path d="M11.2 14.3L18.5 10l-7.3-4.3v8.6z" fill="white" />
          </svg>
          <span style={{ fontSize: 13, fontWeight: 700, color: c.text, letterSpacing: "-0.3px" }}>
            YouTube
          </span>
        </div>

        {/* Fake search bar */}
        <div
          style={{
            flex: 1,
            maxWidth: 380,
            height: 30,
            border: `1px solid ${c.border}`,
            borderRadius: 40,
            display: "flex",
            alignItems: "center",
            paddingLeft: 12,
            paddingRight: 4,
            background: c.bg,
            gap: 8,
          }}
        >
          <span style={{ fontSize: 12, color: c.secondary, flex: 1 }}>Search</span>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: c.surface,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill={c.secondary}>
              <path d="M15.5 14h-.79l-.28-.27A6.5 6.5 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
          </div>
        </div>

        {/* Fake right icons */}
        <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "#ff0000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Filter chips */}
      <div
        style={{
          display: "flex",
          gap: 8,
          padding: "10px 16px",
          overflowX: "auto",
          scrollbarWidth: "none",
        }}
      >
        {FILTER_CHIPS.map((chip, i) => (
          <button
            key={chip}
            style={{
              padding: "5px 14px",
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 500,
              whiteSpace: "nowrap",
              border: "none",
              cursor: "pointer",
              fontFamily: "Roboto, Arial, sans-serif",
              background: i === 0 ? c.chipActiveBg : c.surface,
              color: i === 0 ? c.chipActiveText : c.text,
            }}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Video grid — 4 columns, auto-flow, 16 cards total */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px 16px",
          padding: "8px 16px 24px",
        }}
      >
        {Array.from({ length: TOTAL_CARDS }, (_, i) => {
          if (i === USER_CARD_INDEX) {
            return <UserVideoCard key="user" videoData={videoData} isDark={isDark} />;
          }
          const pIdx = i < USER_CARD_INDEX ? i : i - 1;
          const data = placeholders[pIdx];
          if (!data) return <div key={i} />;
          return <PlaceholderVideoCard key={i} data={data} isDark={isDark} />;
        })}
      </div>
    </div>
  );
}

// ─── User video card ──────────────────────────────────────────────────────────

function UserVideoCard({ videoData, isDark }: { videoData: VideoData; isDark: boolean }) {
  const c = ytColors(isDark);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {/* Thumbnail */}
      <div
        style={{
          position: "relative",
          aspectRatio: "16/9",
          borderRadius: 10,
          overflow: "hidden",
          background: isDark ? "#272727" : "#e5e5e5",
          boxShadow: "0 0 0 2px #ff0000",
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
        <YourVideoBadge />
      </div>

      {/* Meta */}
      <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <ChannelIcon
          iconUrl={videoData.channelIconUrl}
          name={videoData.channelName}
          size={36}
          isDark={isDark}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: c.text,
              lineHeight: 1.4,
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
          <div style={{ display: "flex", alignItems: "center", marginTop: 4 }}>
            <span style={{ fontSize: 13, color: c.secondary, fontFamily: "Roboto, Arial, sans-serif" }}>
              {videoData.channelName}
            </span>
            {videoData.verified && (
              <span style={{ color: c.secondary }}>
                <CheckBadge size={13} />
              </span>
            )}
          </div>
          <p style={{ fontSize: 13, color: c.secondary, margin: 0, fontFamily: "Roboto, Arial, sans-serif" }}>
            {videoData.views} views · {videoData.age}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Placeholder video card ───────────────────────────────────────────────────

function PlaceholderVideoCard({ data, isDark }: { data: PlaceholderVideo; isDark: boolean }) {
  const c = ytColors(isDark);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        style={{
          position: "relative",
          aspectRatio: "16/9",
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        <PlaceholderThumbnail data={data} />
        <DurationBadge duration={data.duration} />
      </div>

      <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
        <ChannelIcon
          iconBg={data.iconBg}
          initial={data.initial}
          name={data.channel}
          size={36}
          isDark={isDark}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: c.text,
              lineHeight: 1.4,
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
          <p style={{ fontSize: 13, color: c.secondary, marginTop: 4, fontFamily: "Roboto, Arial, sans-serif" }}>
            {data.channel}
          </p>
          <p style={{ fontSize: 13, color: c.secondary, margin: 0, fontFamily: "Roboto, Arial, sans-serif" }}>
            {data.views} views · {data.age}
          </p>
        </div>
      </div>
    </div>
  );
}
