"use client";

import { useState } from "react";

export interface KeywordMarqueeProps {
  keywords: readonly string[];
}

export function KeywordMarquee({ keywords }: KeywordMarqueeProps) {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      aria-label="Cakupan layanan utama"
      className="border-y border-charcoal/15 bg-soft-gray text-charcoal"
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <div className="group min-w-0 flex-1 overflow-hidden">
          {isPaused ? (
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 py-1 font-dm-sans text-sm font-medium text-charcoal">
              {keywords.map((keyword) => (
                <li key={keyword} className="inline-flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 bg-charcoal"
                  />
                  <span>{keyword}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="animate-vassa-marquee flex w-max items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap">
              <ul className="flex items-center gap-6 pr-6 font-dm-sans text-sm font-medium text-charcoal motion-reduce:flex-wrap motion-reduce:gap-x-5 motion-reduce:gap-y-2 motion-reduce:pr-0">
                {keywords.map((keyword) => (
                  <li
                    key={keyword}
                    className="inline-flex shrink-0 items-center gap-3"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 bg-charcoal"
                    />
                    <span>{keyword}</span>
                  </li>
                ))}
              </ul>
              <ul
                aria-hidden="true"
                className="flex items-center gap-6 pr-6 font-dm-sans text-sm font-medium text-charcoal motion-reduce:hidden"
              >
                {keywords.map((keyword) => (
                  <li
                    key={`dup-${keyword}`}
                    className="inline-flex shrink-0 items-center gap-3"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 bg-charcoal" />
                    <span>{keyword}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-pressed={isPaused}
          aria-label={
            isPaused
              ? "Putar animasi strip kata kunci"
              : "Jeda animasi strip kata kunci"
          }
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg border border-charcoal bg-warm-white px-3 font-dm-sans text-xs font-medium text-charcoal transition-colors duration-150 hover:bg-vassa-yellow"
        >
          {isPaused ? "Putar" : "Jeda"}
        </button>
      </div>
    </section>
  );
}
