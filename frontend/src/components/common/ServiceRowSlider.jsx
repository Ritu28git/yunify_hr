import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ServiceCard } from './ServiceCard';

const AUTO_SLIDE_MS = 3000;

/**
 * Smooth infinite horizontal 3-card-per-row auto-slider (3s interval) with center spotlight.
 * Displays 3 cards per row on md+ screens; the center card scales larger and glows in its accentColor.
 */
export const ServiceRowSlider = ({ items, rowNumber }) => {
  const count = items.length;
  const isLoopable = count >= 3;

  // Start at count so left-of-start clones exist; center visible card is trackIdx + 1
  const [trackIdx, setTrackIdx] = useState(isLoopable ? count : 0);
  const [animateTrack, setAnimateTrack] = useState(true);
  const [interactionTick, setInteractionTick] = useState(0);
  const [expandedId, setExpandedId] = useState(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    setAnimateTrack(false);
    setTrackIdx(isLoopable ? count : 0);
  }, [count, isLoopable]);

  useEffect(() => {
    if (!animateTrack) {
      const id = window.requestAnimationFrame(() => setAnimateTrack(true));
      return () => window.cancelAnimationFrame(id);
    }
    return undefined;
  }, [animateTrack]);

  useEffect(() => {
    if (!isLoopable || expandedId) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = window.setInterval(() => {
      setAnimateTrack(true);
      setTrackIdx((prev) => prev + 1);
    }, AUTO_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [isLoopable, interactionTick, expandedId]);

  if (count === 0) return null;

  const activeCenterItemIdx = isLoopable ? (trackIdx + 1) % count : 0;

  const stepNext = () => {
    if (!isLoopable) return;
    setAnimateTrack(true);
    setTrackIdx((prev) => prev + 1);
    setInteractionTick((t) => t + 1);
  };

  const stepPrev = () => {
    if (!isLoopable) return;
    setAnimateTrack(true);
    setTrackIdx((prev) => prev - 1);
    setInteractionTick((t) => t + 1);
  };

  const handleTransitionEnd = () => {
    if (!isLoopable) return;
    if (trackIdx >= count * 2) {
      setAnimateTrack(false);
      setTrackIdx(trackIdx - count);
    } else if (trackIdx < count) {
      setAnimateTrack(false);
      setTrackIdx(trackIdx + count);
    }
  };

  const focusItem = (targetIdx) => {
    if (!isLoopable) return;
    setAnimateTrack(true);
    const desiredLeftMod = (targetIdx - 1 + count) % count;
    const currentLeftMod = ((trackIdx % count) + count) % count;
    let delta = desiredLeftMod - currentLeftMod;
    if (delta > 1) delta -= count;
    if (delta < -1) delta += count;
    setTrackIdx((prev) => prev + delta);
    setInteractionTick((t) => t + 1);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) stepNext();
      else stepPrev();
    }
    touchStartX.current = null;
  };

  const extendedItems = isLoopable ? [...items, ...items, ...items] : items;
  const centerSlotIndex = trackIdx + 1;

  return (
    <div
      className="rounded-4xl border border-brand-navy/8 bg-brand-surface/65 px-5 py-6 sm:px-7 sm:py-7"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {isLoopable ? (
        <div className="overflow-x-hidden py-6 -my-3">
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex items-stretch ${
              animateTrack ? 'transition-transform duration-700 ease-in-out' : ''
            }`}
            style={{
              transform: `translateX(-${trackIdx * (100 / 3)}%)`,
            }}
          >
            {extendedItems.map((item, slotIdx) => {
              const id = item._id || item.slug;
              const isCenter = slotIdx === centerSlotIndex;
              return (
                <div
                  key={`${id}-slot-${slotIdx}`}
                  className="w-full shrink-0 px-3 md:w-1/3"
                >
                  <ServiceCard
                    service={item}
                    isCenter={isCenter}
                    dimmed={!isCenter}
                    isSelected={isCenter}
                    isExpanded={expandedId === id}
                    onToggleExpand={() => {
                      focusItem(slotIdx % count);
                      setExpandedId((prev) => (prev === id ? null : id));
                    }}
                    onSelect={() => focusItem(slotIdx % count)}
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          className={`grid items-stretch gap-6 py-3 ${
            count === 1 ? 'mx-auto max-w-md grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {items.map((item, idx) => {
            const id = item._id || item.slug;
            return (
              <ServiceCard
                key={id}
                service={item}
                isCenter={idx === 0}
                isSelected={idx === 0}
                isExpanded={expandedId === id}
                onToggleExpand={() => setExpandedId((prev) => (prev === id ? null : id))}
              />
            );
          })}
        </div>
      )}

      {isLoopable && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={stepPrev}
            aria-label={`Slide group ${rowNumber} left`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-navy/15 bg-white text-brand-navy shadow-sm transition hover:border-brand-purple hover:text-brand-purple"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {items.map((item, idx) => {
              const isCurrent = idx === activeCenterItemIdx;
              const dotAccent = item.accentColor || '#7928B5';
              return (
                <button
                  key={item._id || item.slug}
                  type="button"
                  onClick={() => focusItem(idx)}
                  aria-label={`Focus ${item.title}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className="h-2.5 rounded-full transition-all duration-300"
                  style={{
                    width: isCurrent ? '2rem' : '0.625rem',
                    backgroundColor: isCurrent ? dotAccent : 'rgba(21, 27, 53, 0.2)',
                  }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={stepNext}
            aria-label={`Slide group ${rowNumber} right`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-navy/15 bg-white text-brand-navy shadow-sm transition hover:border-brand-purple hover:text-brand-purple"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
};
