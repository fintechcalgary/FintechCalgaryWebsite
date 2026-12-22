"use client";
import { linkAccent, titleAccent } from "@/lib/uiClassNames";
import { ALERT_WARNING_CLASS, BTN_MARKETING_SOFT_CLASS, TOPIC_CHIP_CLASS } from "@/lib/uiTokens";

import { useState, useMemo, useCallback, useEffect } from "react";
import dynamic from "next/dynamic";
import useSWR from "swr";
import PublicPageShell from "@/components/layout/PublicPageShell";
import {
  PublicPageFrame,
  PublicPageHeader,
  PublicPageMetaDot,
  PublicPageMetaLine,
  PublicLiquidGlassCard,
} from "@/components/layout/PublicPageFrame";
import DigestSnapshotStrip from "@/features/insights/DigestSnapshotStrip";
import FeaturedStoryCard from "@/features/insights/FeaturedStoryCard";
import LiquidGlassCta from "@/components/ui/LiquidGlassCta";
import InsightHighlightRow from "@/features/insights/InsightHighlightRow";
import { OverviewSentimentBar } from "@/features/insights/SentimentBars";
import { ChatBotProvider, useChatBot } from "@/contexts/ChatBotContext";
import ErrorBoundary from "@/components/providers/ErrorBoundary";
import Link from "next/link";
import { FiArrowRight, FiAlertCircle } from "react-icons/fi";
import { LoadingState } from "@/components/ui/Spinner";
import { formatRelativeTime } from "@/lib/dates";
import {
  calculateArticleSentiment,
  deriveTrendingTopics,
} from "@/lib/article-display";

const FinTechChatBot = dynamic(
  () => import("@/features/insights/FinTechChatBot"),
  { ssr: false },
);
const WeeklyDigestModal = dynamic(
  () => import("@/features/insights/WeeklyDigestModal"),
  { ssr: false },
);
const ArticleDetailModal = dynamic(
  () => import("@/features/insights/ArticleDetailModal"),
  { ssr: false },
);

const fetcher = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    return undefined;
  }
  return response.json();
};

function InsightsPageContent() {
  const {
    data: weeklyDigestData,
    error: articlesError,
    isLoading: articlesLoading,
  } = useSWR("/api/insights/current", fetcher, {
    refreshInterval: 15 * 60 * 1000,
    revalidateOnFocus: false,
    dedupingInterval: 30_000,
    shouldRetryOnError: false,
    revalidateOnMount: true,
  });

  const [digestOpen, setDigestOpen] = useState(false);
  const [articleModalOpen, setArticleModalOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [loadDeferredUi, setLoadDeferredUi] = useState(false);
  const { isOpen: chatOpen } = useChatBot();

  useEffect(() => {
    if (chatOpen) setLoadDeferredUi(true);
  }, [chatOpen]);

  useEffect(() => {
    const id = window.requestIdleCallback?.(
      () => setLoadDeferredUi(true),
      { timeout: 2000 },
    );
    const fallback = window.setTimeout(() => setLoadDeferredUi(true), 1500);
    return () => {
      if (id != null) window.cancelIdleCallback?.(id);
      window.clearTimeout(fallback);
    };
  }, []);

  const handleReadMore = useCallback((e, article, summary = null) => {
    e.preventDefault();
    e.stopPropagation();
    const articleWithSummary = summary ? { ...article, summary } : article;
    setSelectedArticle(articleWithSummary);
    setArticleModalOpen(true);
  }, []);

  const {
    data: statsData,
    error: statsError,
    isLoading: statsLoading,
  } = useSWR("/api/articles/stats", fetcher, {
    refreshInterval: 15 * 60 * 1000,
    revalidateOnFocus: false,
    dedupingInterval: 60_000,
    shouldRetryOnError: false,
    isPaused: () => articlesLoading,
  });

  const articles = useMemo(
    () =>
      Array.isArray(weeklyDigestData?.articles)
        ? weeklyDigestData.articles
        : [],
    [weeklyDigestData],
  );
  const weeklyStats = weeklyDigestData?.stats || null;
  const lastRefresh = weeklyDigestData?.lastRefresh
    ? new Date(weeklyDigestData.lastRefresh)
    : null;

  const hasConnectionError =
    (articlesError || statsError) && !weeklyDigestData && !statsData;

  const totalArchiveArticles = statsData?.overall?.totalArticles || 0;
  const topStories = articles;
  const trendingTopics = useMemo(
    () => deriveTrendingTopics(articles),
    [articles],
  );

  const keyInsights = useMemo(() => {
    if (!statsData?.overall && !weeklyStats) return null;
    return {
      totalArticles: articles.length || 0,
      withSummaries:
        articles.filter((a) => a.summary && a.summary.trim()).length || 0,
      uniqueSources:
        new Set(articles.map((a) => a.source).filter(Boolean)).size || 0,
      coverage: 7,
      totalArchiveArticles,
    };
  }, [statsData?.overall, weeklyStats, articles, totalArchiveArticles]);

  const sentimentData = useMemo(
    () =>
      calculateArticleSentiment(
        topStories.length > 0 ? topStories : articles.slice(0, 10),
      ),
    [topStories, articles],
  );

  return (
    <PublicPageShell title="Insights | FinTech Calgary">
      <PublicPageFrame>
        {hasConnectionError && (
          <div
            className={`${ALERT_WARNING_CLASS} animate-fade-in-down mb-6`.trim()}
          >
            <div className="flex items-center gap-2">
              <FiAlertCircle className="h-5 w-5 shrink-0" />
              <div>
                <strong>Database Connection Required:</strong> MongoDB is not
                connected. Connect to MongoDB to view articles and insights.
              </div>
            </div>
          </div>
        )}

        <PublicPageHeader
          lede="Weekly fintech news digests, top stories, and short article summaries we track for members"
          title="Insights"
        >
          <PublicPageMetaLine className="mt-6">
            Updated daily
            <PublicPageMetaDot />
            Short article summaries
            {lastRefresh && (
              <>
                <PublicPageMetaDot />
                Last refresh: {formatRelativeTime(lastRefresh)}
              </>
            )}
          </PublicPageMetaLine>

          {articles.length > 0 && (
            <div className="mt-8 w-full max-w-full px-1 sm:px-0">
              <button
                type="button"
                onMouseEnter={() => {
                  void import("@/features/insights/WeeklyDigestModal");
                }}
                onClick={() => setDigestOpen(true)}
                className={`${BTN_MARKETING_SOFT_CLASS} group mx-auto flex w-full max-w-md flex-wrap items-center justify-center gap-x-2 gap-y-1 !px-4 !py-3 !text-sm !tracking-normal sm:w-auto sm:max-w-none sm:flex-nowrap sm:!px-5 sm:!py-2.5`.trim()}
              >
                <span className="text-center leading-snug">
                  This Week&apos;s Full Digest
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums text-white/70">
                  <span
                    className="rounded-md border border-white/15 bg-white/[0.06] px-2 py-0.5 text-xs font-semibold text-white"
                    aria-label={`${articles.length} articles`}
                  >
                    {articles.length}
                  </span>
                  <FiArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          )}
        </PublicPageHeader>

        {keyInsights && (
          <DigestSnapshotStrip
            keyInsights={keyInsights}
            totalArchiveArticles={totalArchiveArticles}
          />
        )}

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-8">
            <section className="animate-fade-in-up">
              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <h2
                    className={`${titleAccent} mb-0 text-xl sm:text-2xl`.trim()}
                  >
                    This Week&apos;s Top Stories
                  </h2>
                  <Link
                    href="/articles"
                    className={`${linkAccent} inline-flex shrink-0 items-center gap-1 text-sm font-medium`.trim()}
                  >
                    View All
                    <FiArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div>
                  {articlesLoading ? (
                    <LoadingState size="md" className="py-8" />
                  ) : topStories.length > 0 ? (
                    <div className="space-y-3">
                      {topStories.slice(0, 3).map((article, index) => (
                        <div
                          key={article._id || article.url || index}
                          className="animate-fade-in-up"
                          style={{
                            animationDelay: `${120 + index * 60}ms`,
                            animationFillMode: "backwards",
                          }}
                        >
                          <FeaturedStoryCard
                            article={article}
                            featured={index === 0}
                            onReadMore={handleReadMore}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center">
                      <p className="text-muted">No top stories available yet</p>
                      <p className="text-muted mt-2">
                        Check back soon for the latest FinTech news
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>

            <section className="animate-fade-in-up animation-delay-300">
              <PublicLiquidGlassCard>
                <h2
                  className={`${titleAccent} relative z-10 mb-4 text-xl sm:mb-5 sm:text-2xl`.trim()}
                >
                  Key Insights
                </h2>

                <div className="relative z-10">
                  {keyInsights ? (
                    <div className="space-y-2.5">
                      <InsightHighlightRow
                        title="News Coverage"
                        description={`${keyInsights.totalArticles} articles from ${keyInsights.uniqueSources} sources covering ${keyInsights.coverage} days`}
                      />
                      <InsightHighlightRow
                        title="Archive Growth"
                        description={`${keyInsights.totalArchiveArticles || totalArchiveArticles} total articles in archive, updated with each weekly digest release`}
                      />
                      <InsightHighlightRow
                        title="Trending Now"
                        description={`${trendingTopics.length} topics appearing most often in this week's coverage`}
                      />
                    </div>
                  ) : statsLoading ? (
                    <LoadingState size="sm" className="py-6" />
                  ) : (
                    <p className="text-muted py-6 text-center text-sm">
                      Insights will appear once article stats are available.
                    </p>
                  )}
                </div>
              </PublicLiquidGlassCard>
            </section>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-4">
            <section className="animate-fade-in-up animation-delay-300">
              <PublicLiquidGlassCard>
                <h3
                  className={`${titleAccent} relative z-10 mb-3 text-lg sm:mb-4`.trim()}
                >
                  Trending Topics
                </h3>

                <div className="relative z-10">
                  {trendingTopics.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {trendingTopics.map((topic) => (
                        <span key={topic} className={TOPIC_CHIP_CLASS}>
                          {topic}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted">No trending topics yet</p>
                  )}
                </div>
              </PublicLiquidGlassCard>
            </section>

            <section className="animate-fade-in-up animation-delay-600">
              <PublicLiquidGlassCard>
                <h3
                  className={`${titleAccent} relative z-10 mb-3 text-lg sm:mb-4`.trim()}
                >
                  Sentiment Overview
                </h3>

                <div className="relative z-10 space-y-3">
                  <OverviewSentimentBar
                    label="Positive"
                    value={
                      sentimentData.total > 0 ? sentimentData.positive : 0
                    }
                    total={sentimentData.total > 0 ? sentimentData.total : 1}
                    color="green"
                  />
                  <OverviewSentimentBar
                    label="Neutral"
                    value={sentimentData.total > 0 ? sentimentData.neutral : 0}
                    total={sentimentData.total > 0 ? sentimentData.total : 1}
                    color="gray"
                  />
                  <OverviewSentimentBar
                    label="Negative"
                    value={
                      sentimentData.total > 0 ? sentimentData.negative : 0
                    }
                    total={sentimentData.total > 0 ? sentimentData.total : 1}
                    color="red"
                  />
                </div>
              </PublicLiquidGlassCard>
            </section>

            <section className="animate-fade-in-up animation-delay-600">
              <PublicLiquidGlassCard>
                <div className="relative z-10 text-center">
                  <h3
                    className={`${titleAccent} relative z-10 !mb-2 text-lg sm:mb-4`.trim()}
                  >
                    Full archive
                  </h3>
                  <p className="mb-4">
                    Browse every saved article with filters and search
                  </p>
                  <LiquidGlassCta
                    href="/articles"
                    size="sm"
                    className="!px-5 !py-2.5 text-sm"
                  >
                    Browse All Articles
                    <FiArrowRight className="h-4 w-4" />
                  </LiquidGlassCta>
                </div>
              </PublicLiquidGlassCard>
            </section>
          </div>
        </div>
      </PublicPageFrame>

      {loadDeferredUi && <FinTechChatBot articles={articles} />}

      {digestOpen ? (
        <WeeklyDigestModal
          isOpen={digestOpen}
          onClose={() => setDigestOpen(false)}
          articles={articles}
          stats={weeklyStats}
          weekStart={weeklyDigestData?.weekStart}
          weekEnd={weeklyDigestData?.weekEnd}
        />
      ) : null}

      {articleModalOpen && selectedArticle ? (
        <ArticleDetailModal
          isOpen={articleModalOpen}
          onClose={() => {
            setArticleModalOpen(false);
            setSelectedArticle(null);
          }}
          article={selectedArticle}
        />
      ) : null}
    </PublicPageShell>
  );
}

export default function InsightsPage() {
  return (
    <ErrorBoundary>
      <ChatBotProvider>
        <InsightsPageContent />
      </ChatBotProvider>
    </ErrorBoundary>
  );
}