"use client";

import { useRef, useCallback } from "react";
import { VideoData } from "@/lib/types";

interface Props {
  videoData: VideoData;
  onChange: (data: VideoData) => void;
  isDark: boolean;
}

// Approximate character limits before title truncates in each context
const TITLE_LIMITS: Record<string, { label: string; limit: number }> = {
  desktop: { label: "Desktop Home", limit: 60 },
  "mobile-browse": { label: "Mobile Browse", limit: 52 },
  "mobile-suggested": { label: "Suggested", limit: 33 },
  search: { label: "Search", limit: 70 },
};

export default function InputPanel({ videoData, onChange, isDark }: Props) {
  const thumbInputRef = useRef<HTMLInputElement>(null);
  const iconInputRef = useRef<HTMLInputElement>(null);

  const surface = isDark ? "#272727" : "#ffffff";
  const border = isDark ? "#3f3f3f" : "#e5e5e5";
  const text = isDark ? "#f1f1f1" : "#0f0f0f";
  const secondary = isDark ? "#aaaaaa" : "#606060";
  const inputBg = isDark ? "#0f0f0f" : "#ffffff";
  const sectionBg = isDark ? "#1a1a1a" : "#f0f0f0";

  const handleThumbFile = useCallback(
    (file: File) => {
      const url = URL.createObjectURL(file);
      onChange({ ...videoData, thumbnailUrl: url });
    },
    [videoData, onChange]
  );

  const handleIconFile = useCallback(
    (file: File) => {
      const url = URL.createObjectURL(file);
      onChange({ ...videoData, channelIconUrl: url });
    },
    [videoData, onChange]
  );

  const inputStyle: React.CSSProperties = {
    background: inputBg,
    border: `1px solid ${border}`,
    color: text,
    borderRadius: 6,
    padding: "9px 12px",
    width: "100%",
    outline: "none",
    fontSize: 14,
    fontFamily: "Roboto, Arial, sans-serif",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 12,
    fontWeight: 500,
    color: secondary,
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    fontFamily: "Roboto, Arial, sans-serif",
  };

  const titleLen = videoData.title.length;

  return (
    <div
      style={{
        color: text,
        fontFamily: "Roboto, Arial, sans-serif",
      }}
    >
      {/* ─── Thumbnail Upload ─────────────────────────────────── */}
      <Section label="Thumbnail" isDark={isDark}>
        <div
          style={{
            position: "relative",
            aspectRatio: "16/9",
            borderRadius: 8,
            overflow: "hidden",
            cursor: "pointer",
            border: videoData.thumbnailUrl ? "none" : `2px dashed ${border}`,
            background: videoData.thumbnailUrl ? "transparent" : (isDark ? "#1a1a1a" : "#f5f5f5"),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => thumbInputRef.current?.click()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file?.type.startsWith("image/")) handleThumbFile(file);
          }}
          onDragOver={(e) => e.preventDefault()}
        >
          {videoData.thumbnailUrl ? (
            <img
              src={videoData.thumbnailUrl}
              alt="Thumbnail"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ) : (
            <div style={{ textAlign: "center", padding: 16 }}>
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke={secondary}
                strokeWidth="1.5"
                style={{ margin: "0 auto 8px" }}
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21,15 16,10 5,21" />
              </svg>
              <p style={{ fontSize: 13, color: secondary, margin: 0 }}>
                Click or drag to upload
              </p>
              <p style={{ fontSize: 11, color: isDark ? "#555" : "#bbb", margin: "4px 0 0" }}>
                1280×720 recommended
              </p>
            </div>
          )}

          {videoData.thumbnailUrl && (
            <button
              style={{
                position: "absolute",
                top: 8,
                right: 8,
                width: 26,
                height: 26,
                borderRadius: "50%",
                background: "rgba(0,0,0,0.7)",
                border: "none",
                color: "white",
                fontSize: 12,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              onClick={(e) => {
                e.stopPropagation();
                onChange({ ...videoData, thumbnailUrl: null });
              }}
              title="Remove thumbnail"
            >
              ✕
            </button>
          )}
        </div>

        <input
          ref={thumbInputRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleThumbFile(file);
            e.target.value = "";
          }}
        />
      </Section>

      {/* ─── Video Title ──────────────────────────────────────── */}
      <Section label="Video Title" isDark={isDark}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <span style={labelStyle}>Title</span>
          <span style={{ fontSize: 12, color: secondary }}>
            {titleLen} chars
          </span>
        </div>

        <textarea
          value={videoData.title}
          onChange={(e) => onChange({ ...videoData, title: e.target.value })}
          rows={3}
          placeholder="Enter your video title..."
          style={{ ...inputStyle, resize: "none", lineHeight: 1.5 }}
        />

        {/* Per-context truncation warnings */}
        <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 5 }}>
          {Object.entries(TITLE_LIMITS).map(([key, { label, limit }]) => {
            const over = titleLen - limit;
            const truncated = over > 0;
            return (
              <div key={key} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    flexShrink: 0,
                    background: truncated ? "#ff4444" : "#22c55e",
                  }}
                />
                <span style={{ fontSize: 12, color: secondary, flex: 1 }}>{label}</span>
                {truncated ? (
                  <span style={{ fontSize: 12, color: "#ff6b6b" }}>{over} over</span>
                ) : (
                  <span style={{ fontSize: 12, color: "#22c55e" }}>✓</span>
                )}
              </div>
            );
          })}
        </div>
      </Section>

      {/* ─── Duration ────────────────────────────────────────── */}
      <Section label="Duration" isDark={isDark}>
        <label style={labelStyle}>Duration</label>
        <input
          type="text"
          value={videoData.duration}
          onChange={(e) => onChange({ ...videoData, duration: e.target.value })}
          placeholder="e.g. 12:34"
          style={inputStyle}
        />
      </Section>

      {/* ─── Channel ─────────────────────────────────────────── */}
      <Section label="Channel" isDark={isDark}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          {/* Icon upload */}
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              overflow: "hidden",
              cursor: "pointer",
              flexShrink: 0,
              background: isDark ? "#3f3f3f" : "#e0e0e0",
              position: "relative",
            }}
            onClick={() => iconInputRef.current?.click()}
            title="Upload channel icon"
          >
            {videoData.channelIconUrl ? (
              <img
                src={videoData.channelIconUrl}
                alt="Channel"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <svg viewBox="0 0 52 52" fill="none" style={{ width: "100%", height: "100%" }}>
                <circle cx="26" cy="20" r="11" fill={secondary} opacity="0.6" />
                <ellipse cx="26" cy="48" rx="20" ry="13" fill={secondary} opacity="0.4" />
              </svg>
            )}
            {/* Edit overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0.45)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(0,0,0,0)")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white" style={{ opacity: 0.9 }}>
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
              </svg>
            </div>
          </div>

          {/* Channel name */}
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Channel name</label>
            <input
              type="text"
              value={videoData.channelName}
              onChange={(e) => onChange({ ...videoData, channelName: e.target.value })}
              placeholder="Your Channel"
              style={inputStyle}
            />
          </div>
        </div>

        {/* Verified badge toggle */}
        <label
          style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", userSelect: "none" }}
        >
          <div
            style={{
              width: 38,
              height: 22,
              borderRadius: 11,
              background: videoData.verified ? "#065fd4" : (isDark ? "#3f3f3f" : "#c0c0c0"),
              position: "relative",
              transition: "background 0.2s",
              flexShrink: 0,
              cursor: "pointer",
            }}
            onClick={() => onChange({ ...videoData, verified: !videoData.verified })}
          >
            <div
              style={{
                position: "absolute",
                top: 2,
                left: 2,
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: "white",
                transition: "transform 0.2s",
                transform: videoData.verified ? "translateX(16px)" : "translateX(0)",
                boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
              }}
            />
          </div>
          <span style={{ fontSize: 13, color: text }}>Verified badge</span>
        </label>

        <input
          ref={iconInputRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleIconFile(file);
            e.target.value = "";
          }}
        />
      </Section>

      {/* ─── Metadata ────────────────────────────────────────── */}
      <Section label="Metadata" isDark={isDark}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <label style={labelStyle}>View count</label>
            <input
              type="text"
              value={videoData.views}
              onChange={(e) => onChange({ ...videoData, views: e.target.value })}
              placeholder="e.g. 124K"
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Video age</label>
            <input
              type="text"
              value={videoData.age}
              onChange={(e) => onChange({ ...videoData, age: e.target.value })}
              placeholder="e.g. 2 days ago"
              style={inputStyle}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}

// ─── Reusable section wrapper ─────────────────────────────────────────────────

function Section({
  label,
  isDark,
  children,
}: {
  label: string;
  isDark: boolean;
  children: React.ReactNode;
}) {
  const border = isDark ? "#3f3f3f" : "#e5e5e5";
  const headerBg = isDark ? "#1e1e1e" : "#f0f0f0";
  const headerText = isDark ? "#aaaaaa" : "#606060";

  return (
    <div style={{ borderBottom: `1px solid ${border}` }}>
      <div
        style={{
          background: headerBg,
          padding: "8px 16px",
          borderBottom: `1px solid ${border}`,
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: headerText,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            fontFamily: "Roboto, Arial, sans-serif",
          }}
        >
          {label}
        </span>
      </div>
      <div style={{ padding: 16 }}>{children}</div>
    </div>
  );
}
