import { connectToDatabase } from "@/lib/mongodb";
import {
  getCurrentWeeklyDigest,
  getLatestPublishedWeeklyDigest,
  WEEKLY_DIGEST_ARTICLE_LIMIT,
} from "@/lib/models/weeklyDigest";
import { getLiveWeeklyDigest, isMongoConnectionError } from "@/lib/googleNewsRss";

export const dynamic = "force-dynamic";

const ROLLOVER_FALLBACK_HOURS = 12;

// ─── helpers ─────────────────────────────────────────────────────────────────

function digestResponse(data) {
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

async function getLastRefreshTimestamp(db) {
  try {
    const lastRefresh = await db
      .collection("refresh_logs")
      .findOne({}, { sort: { timestamp: -1 }, projection: { timestamp: 1 } });
    return lastRefresh?.timestamp || null;
  } catch {
    return null;
  }
}

function isRolloverFallbackDigest(digest) {
  if (!digest?.weekEnd) return false;
  const weekEnd = new Date(digest.weekEnd);
  const fallbackCutoff = new Date(weekEnd.getTime() + ROLLOVER_FALLBACK_HOURS * 60 * 60 * 1000);
  return new Date() <= fallbackCutoff;
}

async function liveRssFallback() {
  const live = await getLiveWeeklyDigest();
  return digestResponse({
    weekStart: live.weekStart,
    weekEnd: live.weekEnd,
    stats: live.stats,
    articles: live.articles,
    count: live.count,
    source: live.source,
  });
}

// ─── GET /api/insights/current ───────────────────────────────────────────────
//
// Priority:
//   1. Published weekly digest from MongoDB for the current week
//   2. Latest published MongoDB digest while the next scheduled refresh is pending
//   3. Live Google News RSS fallback (when DB is empty or unreachable)
//   4. Empty response (if RSS also fails)

export async function GET() {
  try {
    const db = await connectToDatabase();
    const [digest, lastRefresh] = await Promise.all([
      getCurrentWeeklyDigest(db),
      getLastRefreshTimestamp(db),
    ]);

    if (digest && digest.articles.length > 0) {
      return digestResponse({
        weekStart: digest.weekStart,
        weekEnd: digest.weekEnd,
        stats: digest.stats || null,
        articles: digest.articles.slice(0, WEEKLY_DIGEST_ARTICLE_LIMIT),
        count: digest.articles.length,
        lastRefresh,
      });
    }

    const latestDigest = await getLatestPublishedWeeklyDigest(db);
    if (latestDigest && latestDigest.articles.length > 0 && isRolloverFallbackDigest(latestDigest)) {
      return digestResponse({
        weekStart: latestDigest.weekStart,
        weekEnd: latestDigest.weekEnd,
        stats: latestDigest.stats || null,
        articles: latestDigest.articles.slice(0, WEEKLY_DIGEST_ARTICLE_LIMIT),
        count: latestDigest.articles.length,
        source: "latest-published-digest",
        lastRefresh,
      });
    }

    // DB connected but no digest has been published yet — use live RSS
    const live = await getLiveWeeklyDigest();
    return digestResponse({
      weekStart: live.weekStart,
      weekEnd: live.weekEnd,
      stats: live.stats,
      articles: live.articles,
      count: live.count,
      source: live.source,
      lastRefresh,
    });
  } catch (error) {
    console.error("GET /api/insights/current error:", error);

    if (isMongoConnectionError(error)) {
      try {
        return await liveRssFallback();
      } catch (rssError) {
        console.error("Live RSS fallback failed:", rssError.message);
      }
    }

    return digestResponse({
      weekStart: null,
      weekEnd: null,
      stats: null,
      articles: [],
      count: 0,
      lastRefresh: null,
      error: process.env.NODE_ENV === "development" ? error.message : "Failed to load insights",
    });
  }
}
