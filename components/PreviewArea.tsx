"use client";

import { useState, useRef, useCallback } from "react";
import { VideoData } from "@/lib/types";
import { PlaceholderVideo } from "@/lib/placeholders";
import DesktopHome from "./previews/DesktopHome";
import MobileBrowse from "./previews/MobileBrowse";
import MobileSuggested from "./previews/MobileSuggested";
import SearchResults from "./previews/SearchResults";

type Tab = "desktop" | "mobile-browse" | "mobile-suggested" | "search";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  {
    id: "desktop",
    label: "Desktop Home",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h7v2H8v2h8v-2h-2v-2h7c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H3V4h18v12z" />
      </svg>
    ),
  },
  {
    id: "mobile-browse",
    label: "Mobile Browse",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" />
      </svg>
    ),
  },
  {
    id: "mobile-suggested",
    label: "Suggested",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z" />
      </svg>
    ),
  },
  {
    id: "search",
    label: "Search",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M15.5 14h-.79l-.28-.27A6.5 6.5 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
      </svg>
    ),
  },
];

interface Props {
  videoData: VideoData;
  isDark: boolean;
  placeholders: PlaceholderVideo[];
}

export default function PreviewArea({ videoData, isDark, placeholders }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("desktop");
  const [isExporting, setIsExporting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const border = isDark ? "#3f3f3f" : "#e5e5e5";
  const bg = isDark ? "#0f0f0f" : "#ffffff";
  const text = isDark ? "#f1f1f1" : "#0f0f0f";
  const secondary = isDark ? "#aaaaaa" : "#606060";
  const surface = isDark ? "#272727" : "#f2f2f2";

  const handleExport = useCallback(async () => {
    if (!previewRef.current) return;
    setIsExporting(true);
    try {
      const { default: html2canvas } = await import("html2canvas");
      const canvas = await html2canvas(previewRef.current, {
        backgroundColor: isDark ? "#0f0f0f" : "#ffffff",
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const link = document.createElement("a");
      link.download = `youtube-${activeTab}-preview.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
    } finally {
      setIsExporting(false);
    }
  }, [isDark, activeTab]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: bg,
      }}
    >
      {/* Tab bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 16px",
          borderBottom: `1px solid ${border}`,
          background: bg,
          position: "sticky",
          top: 0,
          zIndex: 10,
          gap: 12,
        }}
      >
        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, overflowX: "auto", scrollbarWidth: "none" }}>
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 14px",
                  borderRadius: 20,
                  fontSize: 13,
                  fontWeight: active ? 600 : 400,
                  whiteSpace: "nowrap",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "Roboto, Arial, sans-serif",
                  background: active ? (isDark ? "#f1f1f1" : "#0f0f0f") : "transparent",
                  color: active ? (isDark ? "#0f0f0f" : "#ffffff") : secondary,
                  transition: "background 0.15s, color 0.15s",
                }}
              >
                <span style={{ opacity: active ? 1 : 0.7 }}>{tab.icon}</span>
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Export button */}
        <button
          onClick={handleExport}
          disabled={isExporting}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "7px 16px",
            borderRadius: 20,
            fontSize: 13,
            fontWeight: 600,
            border: "none",
            cursor: isExporting ? "not-allowed" : "pointer",
            fontFamily: "Roboto, Arial, sans-serif",
            background: "#ff0000",
            color: "white",
            opacity: isExporting ? 0.7 : 1,
            transition: "opacity 0.15s",
            flexShrink: 0,
          }}
        >
          {isExporting ? (
            <>
              <span
                style={{
                  width: 14,
                  height: 14,
                  border: "2px solid rgba(255,255,255,0.4)",
                  borderTopColor: "white",
                  borderRadius: "50%",
                  display: "inline-block",
                  animation: "spin 0.8s linear infinite",
                }}
              />
              Exporting...
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="7,10 12,15 17,10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Export PNG
            </>
          )}
        </button>
      </div>

      {/* Context label */}
      <div
        style={{
          padding: "10px 20px 0",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            fontSize: 12,
            color: secondary,
            fontFamily: "Roboto, Arial, sans-serif",
          }}
        >
          Previewing:
        </span>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: text,
            fontFamily: "Roboto, Arial, sans-serif",
          }}
        >
          {TABS.find((t) => t.id === activeTab)?.label}
        </span>
        <span
          style={{
            fontSize: 11,
            color: secondary,
            background: surface,
            padding: "2px 8px",
            borderRadius: 10,
            fontFamily: "Roboto, Arial, sans-serif",
          }}
        >
          {isDark ? "Dark mode" : "Light mode"}
        </span>
      </div>

      {/* Preview content */}
      <div style={{ flex: 1, overflow: "auto", padding: "12px 20px 24px" }}>
        <div ref={previewRef} className="fade-in" key={activeTab}>
          {activeTab === "desktop" && <DesktopHome videoData={videoData} isDark={isDark} placeholders={placeholders} />}
          {activeTab === "mobile-browse" && <MobileBrowse videoData={videoData} isDark={isDark} placeholders={placeholders} />}
          {activeTab === "mobile-suggested" && <MobileSuggested videoData={videoData} isDark={isDark} placeholders={placeholders} />}
          {activeTab === "search" && <SearchResults videoData={videoData} isDark={isDark} placeholders={placeholders} />}
        </div>
      </div>
    </div>
  );
}
