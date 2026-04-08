import { VideoData } from "@/lib/types";
import { PlaceholderVideo } from "@/lib/placeholders";

// ─── Color helpers ────────────────────────────────────────────────────────────

export const ytColors = (dark: boolean) => ({
  bg: dark ? "#0f0f0f" : "#ffffff",
  surface: dark ? "#272727" : "#f2f2f2",
  surfaceHover: dark ? "#3f3f3f" : "#e5e5e5",
  text: dark ? "#f1f1f1" : "#0f0f0f",
  secondary: dark ? "#aaaaaa" : "#606060",
  border: dark ? "#3f3f3f" : "#e5e5e5",
  chipActiveBg: dark ? "#f1f1f1" : "#0f0f0f",
  chipActiveText: dark ? "#0f0f0f" : "#ffffff",
});

// ─── Duration badge ───────────────────────────────────────────────────────────

export function DurationBadge({ duration }: { duration: string }) {
  if (!duration) return null;
  return (
    <span
      style={{
        position: "absolute",
        bottom: 6,
        right: 6,
        background: "rgba(0,0,0,0.85)",
        color: "#ffffff",
        fontSize: 12,
        fontWeight: 500,
        padding: "1px 5px",
        borderRadius: 4,
        letterSpacing: "0.01em",
        lineHeight: "18px",
        fontFamily: "Roboto, Arial, sans-serif",
      }}
    >
      {duration}
    </span>
  );
}

// ─── Channel icon (user's or placeholder) ────────────────────────────────────

export function ChannelIcon({
  iconUrl,
  name,
  iconBg,
  initial,
  size,
  isDark,
}: {
  iconUrl?: string | null;
  name: string;
  iconBg?: string;
  initial?: string;
  size: number;
  isDark: boolean;
}) {
  const style: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: "50%",
    flexShrink: 0,
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  if (iconUrl) {
    return (
      <div style={style}>
        <img src={iconUrl} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    );
  }

  if (iconBg && initial) {
    return (
      <div
        style={{
          ...style,
          background: iconBg,
          color: "#ffffff",
          fontSize: size * 0.42,
          fontWeight: 700,
          fontFamily: "Roboto, Arial, sans-serif",
        }}
      >
        {initial}
      </div>
    );
  }

  // Default avatar for user channel
  return (
    <div style={{ ...style, background: isDark ? "#3f3f3f" : "#d0d0d0" }}>
      <svg viewBox="0 0 40 40" fill="none" style={{ width: "100%", height: "100%" }}>
        <circle cx="20" cy="15" r="8" fill={isDark ? "#aaaaaa" : "#888888"} opacity="0.7" />
        <ellipse cx="20" cy="38" rx="15" ry="10" fill={isDark ? "#aaaaaa" : "#888888"} opacity="0.5" />
      </svg>
    </div>
  );
}

// ─── Verified check badge ─────────────────────────────────────────────────────

export function CheckBadge({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ flexShrink: 0, marginLeft: 3 }}
    >
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5l-4.5-4.5 1.41-1.41L10 13.67l7.59-7.59L19 7.5l-9 9z" />
    </svg>
  );
}

// ─── Placeholder gradient thumbnail ──────────────────────────────────────────

export function PlaceholderThumbnail({ data }: { data: PlaceholderVideo }) {
  if (data.thumbnailUrl) {
    return (
      <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
        <img
          src={data.thumbnailUrl}
          alt={data.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: `linear-gradient(145deg, ${data.from}, ${data.to})`,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(-45deg, transparent, transparent 12px, rgba(255,255,255,0.04) 12px, rgba(255,255,255,0.04) 13px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.3))",
        }}
      />
    </div>
  );
}

// ─── Empty thumbnail (user hasn't uploaded yet) ───────────────────────────────

export function EmptyThumbnail({ isDark }: { isDark: boolean }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: isDark ? "#272727" : "#e5e5e5",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
      }}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke={isDark ? "#555" : "#aaa"}
        strokeWidth="1.5"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21,15 16,10 5,21" />
      </svg>
      <span
        style={{
          fontSize: 11,
          color: isDark ? "#555" : "#aaa",
          fontFamily: "Roboto, Arial, sans-serif",
          textAlign: "center",
          padding: "0 8px",
        }}
      >
        Upload thumbnail
      </span>
    </div>
  );
}

// ─── "Your Video" highlight badge ────────────────────────────────────────────

export function YourVideoBadge() {
  return (
    <div
      style={{
        position: "absolute",
        top: 6,
        left: 6,
        background: "#ff0000",
        color: "#ffffff",
        fontSize: 10,
        fontWeight: 700,
        padding: "2px 7px",
        borderRadius: 3,
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        fontFamily: "Roboto, Arial, sans-serif",
        zIndex: 2,
      }}
    >
      Your Video
    </div>
  );
}

// ─── User video card meta block (shared across views) ────────────────────────

export function UserVideoMeta({
  videoData,
  isDark,
  titleSize = 14,
  metaSize = 12,
  avatarSize = 36,
}: {
  videoData: VideoData;
  isDark: boolean;
  titleSize?: number;
  metaSize?: number;
  avatarSize?: number;
}) {
  const c = ytColors(isDark);
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
      <ChannelIcon
        iconUrl={videoData.channelIconUrl}
        name={videoData.channelName}
        size={avatarSize}
        isDark={isDark}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            fontSize: titleSize,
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
          <span style={{ fontSize: metaSize, color: c.secondary, fontFamily: "Roboto, Arial, sans-serif" }}>
            {videoData.channelName}
          </span>
          {videoData.verified && (
            <span style={{ color: c.secondary }}>
              <CheckBadge size={metaSize} />
            </span>
          )}
        </div>
        <p
          style={{
            fontSize: metaSize,
            color: c.secondary,
            margin: 0,
            fontFamily: "Roboto, Arial, sans-serif",
          }}
        >
          {videoData.views} views · {videoData.age}
        </p>
      </div>
    </div>
  );
}
