"use client";
import { BTN_READ_MORE_SUBTLE_CLASS } from "@/lib/uiTokens";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";

import { memo, useState } from "react";
import { FiArrowRight, FiSearch } from "react-icons/fi";
import { useChatBot } from "@/contexts/ChatBotContext";
import { formatDateShort } from "@/lib/dates";
import {
  extractReadableSource,
  truncateWords,
} from "@/lib/article-display";

function FeaturedStoryCard({
  article,
  featured = false,
  onReadMore,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const { openChatWithArticle } = useChatBot();
  const summary = article.summary || null;

  const handleCheckoutToAI = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openChatWithArticle?.(article);
  };

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {openChatWithArticle && (
        <button
          type="button"
          onClick={handleCheckoutToAI}
          className={`absolute bottom-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-primary/90 text-white transition-[opacity,transform,background-color] duration-200 hover:scale-105 hover:bg-primary active:scale-95 ${
            isHovered
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }`}
          title="Analyze with AI"
        >
          <FiSearch className="h-4 w-4" />
        </button>
      )}

      <LiquidGlassCard
        className={`relative overflow-hidden p-0 ${isHovered ? "ring-1 ring-primary/40" : ""}`.trim()}
      >
        <div
          className={`flex gap-4 p-3.5 sm:p-4 ${
            featured ? "flex-col md:flex-row" : "flex-row"
          }`}
        >
          <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
            <p className="text-muted mb-1 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium uppercase tracking-wide">
                {extractReadableSource(article)}
              </span>
              <span aria-hidden>•</span>
              <span>
                {formatDateShort(article.date || article.publishedAt)}
              </span>
              {featured && (
                <>
                  <span aria-hidden>•</span>
                  <span className="rounded-md border border-primary/30 bg-primary/20 px-2 py-0.5 text-xs text-primary">
                    Featured
                  </span>
                </>
              )}
            </p>
            <h3 className="mb-2 line-clamp-2 text-lg transition-colors group-hover:text-primary">
              {article.title}
            </h3>
            <button
              type="button"
              onClick={(e) => onReadMore(e, article, summary)}
              className={`${BTN_READ_MORE_SUBTLE_CLASS} w-fit !text-xs`.trim()}
            >
              Read more
              <FiArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        <div
          className={`absolute inset-0 glass p-4 transition-opacity duration-150 ${
            isHovered
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0"
          }`}
          style={{ "--glass-opacity": 0.92 }}
        >
          <div className="flex h-full flex-col">
            <div className="min-h-0 flex-1 overflow-hidden">
              {summary ? (
                <p className="line-clamp-3">
                  {truncateWords(summary, 60)}
                </p>
              ) : (
                <p className="text-muted text-xs italic">
                  Summary will be available after the weekly digest refresh.
                </p>
              )}
            </div>
            <div className="mt-2 flex shrink-0 items-center gap-2 text-xs text-primary">
              <button
                type="button"
                onClick={(e) => onReadMore(e, article, summary)}
                className={BTN_READ_MORE_SUBTLE_CLASS}
              >
                <span>Read more</span>
                <FiArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </LiquidGlassCard>
    </div>
  );
}

export default memo(FeaturedStoryCard);
