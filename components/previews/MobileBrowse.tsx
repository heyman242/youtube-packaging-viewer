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

const USER_CARD_INDEX = 1; // User's card appears second

export default function MobileBrowse({ videoData, isDark, placeholders: allPlaceholders }: Props) {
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
            background: c.bg,
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 600, color: c.text, fontFamily: "Roboto, Arial, sans-serif" }}>
            9:41
          </span>
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            {/* Signal */}
            <svg width="16" height="12" viewBox="0 0 16 12" fill={c.text}>
              <rect x="0" y="8" width="3" height="4" rx="0.5" />
              <rect x="4.5" y="5" width="3" height="7" rx="0.5" />
              <rect x="9" y="2" width="3" height="10" rx="0.5" />
              <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" opacity="0.3" />
            </svg>
            {/* WiFi */}
            <svg width="15" height="11" viewBox="0 0 15 11" fill="none" stroke={c.text} strokeWidth="1.5" strokeLinecap="round">
              <path d="M1 3.5C3.6 1.3 7.5 0 7.5 0s3.9 1.3 6.5 3.5" opacity="0.3" />
              <path d="M2.8 5.8C4.4 4.3 6.2 3.5 7.5 3.5s3.1.8 4.7 2.3" />
              <path d="M4.8 8C5.7 7.1 6.6 6.5 7.5 6.5s1.8.6 2.7 1.5" />
              <circle cx="7.5" cy="10" r="0.8" fill={c.text} stroke="none" />
            </svg>
            {/* Battery */}
            <svg width="22" height="11" viewBox="0 0 22 11" fill="none">
              <rect x="0.5" y="0.5" width="18" height="10" rx="2" stroke={c.text} strokeWidth="1" />
              <rect x="2" y="2" width="13" height="7" rx="1" fill={c.text} />
              <path d="M19.5 3.5v4" stroke={c.text} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* YouTube mobile header */}
        <div
          style={{
            background: c.bg,
            padding: "6px 14px 6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
            <svg height="14" viewBox="0 0 28 20" fill="none">
              <path d="M27.4 3.1A3.5 3.5 0 0 0 25 .6C22.8 0 14 0 14 0S5.2 0 3 .6A3.5 3.5 0 0 0 .6 3.1C0 5.3 0 10 0 10s0 4.7.6 6.9A3.5 3.5 0 0 0 3 19.4C5.2 20 14 20 14 20s8.8 0 11-.6a3.5 3.5 0 0 0 2.4-2.5C28 14.7 28 10 28 10s0-4.7-.6-6.9z" fill="#FF0000" />
              <path d="M11.2 14.3L18.5 10l-7.3-4.3v8.6z" fill="white" />
            </svg>
            <span style={{ fontSize: 14, fontWeight: 700, color: c.text, fontFamily: "Roboto, Arial, sans-serif" }}>
              YouTube
            </span>
          </div>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={c.text}>
              <path d="M15.5 14h-.79l-.28-.27A6.5 6.5 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={c.text}>
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
            </svg>
            <div
              style={{
                width: 26,
                height: 26,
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

        {/* Scrollable feed — 17 total (1 user + 16 competitors) */}
        <div style={{ flex: 1, overflowY: "auto", scrollbarWidth: "none" }}>
          {Array.from({ length: 17 }, (_, i) => {
            if (i === USER_CARD_INDEX) {
              return <MobileUserCard key="user" videoData={videoData} isDark={isDark} />;
            }
            const pIdx = i < USER_CARD_INDEX ? i : i - 1;
            return (
              <MobilePlaceholderCard key={i} data={placeholders[pIdx] ?? allPlaceholders[0]} isDark={isDark} />
            );
          })}
        </div>

        {/* Bottom nav bar */}
        <div
          style={{
            background: c.bg,
            borderTop: `1px solid ${c.border}`,
            height: 54,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            flexShrink: 0,
          }}
        >
          {[
            { label: "Home", active: true, path: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" },
            { label: "Shorts", active: false, path: "M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" },
            { label: "+", active: false, path: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" },
            { label: "Subs", active: false, path: "M10 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-5l-4-4V5c0-1.1-.9-2-2-2zm-1 14H6v-2h3v2zm0-4H6v-2h3v2zm0-4H6V7h3v2zm4 8h-3v-2h3v2zm0-4h-3v-2h3v2zm0-4h-3V7h3v2z" },
            { label: "You", active: false, path: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
                opacity: item.active ? 1 : 0.5,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={item.active ? c.text : c.secondary}>
                <path d={item.path} />
              </svg>
              <span
                style={{
                  fontSize: 9,
                  color: item.active ? c.text : c.secondary,
                  fontFamily: "Roboto, Arial, sans-serif",
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Mobile user card ─────────────────────────────────────────────────────────

function MobileUserCard({ videoData, isDark }: { videoData: VideoData; isDark: boolean }) {
  const c = ytColors(isDark);

  return (
    <div style={{ marginBottom: 4 }}>
      {/* Thumbnail full width */}
      <div
        style={{
          position: "relative",
          aspectRatio: "16/9",
          background: isDark ? "#272727" : "#e5e5e5",
          outline: "2px solid #ff0000",
          outlineOffset: -2,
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

      {/* Meta row */}
      <div style={{ display: "flex", gap: 10, padding: "10px 14px", alignItems: "flex-start" }}>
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
          <div style={{ display: "flex", alignItems: "center", marginTop: 3 }}>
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
            {videoData.views} views · {videoData.age}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Mobile placeholder card ──────────────────────────────────────────────────

function MobilePlaceholderCard({ data, isDark }: { data: PlaceholderVideo; isDark: boolean }) {
  const c = ytColors(isDark);

  return (
    <div style={{ marginBottom: 4 }}>
      <div style={{ position: "relative", aspectRatio: "16/9" }}>
        <PlaceholderThumbnail data={data} />
        <DurationBadge duration={data.duration} />
      </div>

      <div style={{ display: "flex", gap: 10, padding: "10px 14px", alignItems: "flex-start" }}>
        <ChannelIcon iconBg={data.iconBg} initial={data.initial} name={data.channel} size={36} isDark={isDark} />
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
          <p style={{ fontSize: 12, color: c.secondary, marginTop: 3, fontFamily: "Roboto, Arial, sans-serif" }}>
            {data.channel} · {data.views} views · {data.age}
          </p>
        </div>
      </div>
    </div>
  );
}
