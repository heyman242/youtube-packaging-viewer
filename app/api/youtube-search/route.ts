import { NextRequest, NextResponse } from "next/server";
import { PlaceholderVideo } from "@/lib/placeholders";

const BASE = "https://www.googleapis.com/youtube/v3";

function formatViews(count: string): string {
  const n = parseInt(count, 10);
  if (isNaN(n)) return "0";
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

function formatAge(publishedAt: string): string {
  const diffMs = Date.now() - new Date(publishedAt).getTime();
  const d = Math.floor(diffMs / 86_400_000);
  if (d === 0) return "Today";
  if (d === 1) return "1 day ago";
  if (d < 7) return `${d} days ago`;
  if (d < 14) return "1 week ago";
  if (d < 30) return `${Math.floor(d / 7)} weeks ago`;
  if (d < 60) return "1 month ago";
  if (d < 365) return `${Math.floor(d / 30)} months ago`;
  if (d < 730) return "1 year ago";
  return `${Math.floor(d / 365)} years ago`;
}

function formatDuration(iso: string): string {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return "";
  const h = parseInt(m[1] || "0");
  const min = parseInt(m[2] || "0");
  const s = parseInt(m[3] || "0");
  if (h > 0) return `${h}:${String(min).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${min}:${String(s).padStart(2, "0")}`;
}

function parseDurationToSeconds(iso: string): number {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 0;
  return parseInt(m[1] || "0") * 3600 + parseInt(m[2] || "0") * 60 + parseInt(m[3] || "0");
}

const COLORS = [
  "#1565C0", "#37474F", "#B71C1C", "#E65100", "#4A148C",
  "#004D40", "#880E4F", "#01579B", "#1B5E20", "#4E342E",
  "#F57F17", "#1A237E", "#006064", "#33691E", "#5D4037",
];

function channelColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return COLORS[Math.abs(hash) % COLORS.length];
}

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim();
  if (!q) return NextResponse.json({ error: "Missing query" }, { status: 400 });

  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey || apiKey === "your_youtube_api_key_here") {
    return NextResponse.json({ error: "YouTube API key not configured" }, { status: 500 });
  }

  // 1. Search (request 25 so we have enough after filtering Shorts)
  const searchRes = await fetch(
    `${BASE}/search?part=snippet&q=${encodeURIComponent(q)}&type=video&order=viewCount&maxResults=25&key=${apiKey}`
  );
  const searchData = await searchRes.json();

  if (!searchRes.ok) {
    return NextResponse.json(
      { error: searchData.error?.message ?? "YouTube search failed" },
      { status: searchRes.status }
    );
  }

  const items: any[] = searchData.items ?? [];
  if (items.length === 0) return NextResponse.json({ videos: [] });

  const videoIds = items.map((item) => item.id.videoId).join(",");

  // 2. Fetch statistics + duration in one call
  const detailsRes = await fetch(
    `${BASE}/videos?part=statistics,contentDetails&id=${videoIds}&key=${apiKey}`
  );
  const detailsData = await detailsRes.json();

  const detailsMap: Record<string, any> = {};
  for (const v of detailsData.items ?? []) detailsMap[v.id] = v;

  const videos: PlaceholderVideo[] = items
    .filter((item) => {
      const id = item.id.videoId;
      const details = detailsMap[id];
      const durationSecs = parseDurationToSeconds(details?.contentDetails?.duration ?? "PT0S");
      // Exclude Shorts (≤ 60 seconds)
      return durationSecs > 60;
    })
    .slice(0, 16)
    .map((item) => {
      const id = item.id.videoId;
      const snippet = item.snippet;
      const details = detailsMap[id];
      const color = channelColor(snippet.channelTitle);

      const thumbnailUrl =
        snippet.thumbnails?.maxres?.url ??
        snippet.thumbnails?.standard?.url ??
        snippet.thumbnails?.high?.url ??
        snippet.thumbnails?.medium?.url ??
        snippet.thumbnails?.default?.url ??
        "";

      return {
        title: snippet.title,
        channel: snippet.channelTitle,
        views: formatViews(details?.statistics?.viewCount ?? "0"),
        age: formatAge(snippet.publishedAt),
        duration: formatDuration(details?.contentDetails?.duration ?? "PT0S"),
        thumbnailUrl,
        from: color,
        to: color,
        iconBg: color,
        initial: snippet.channelTitle.trim().charAt(0).toUpperCase(),
      };
    });

  return NextResponse.json({ videos });
}
