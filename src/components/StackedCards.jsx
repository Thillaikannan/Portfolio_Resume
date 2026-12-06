import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Adobe-inspired overlapping stacked-card deck.
 * Uses CSS Grid cell sharing (col-start-1 row-start-1) so every card matches
 * the tallest card height and trailing cards never overflow onto the controls.
 */
export default function StackedCards({
  items,
  renderCard,
  label = 'Card deck',
  darkControls = false,
  className = '',
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompact, setIsCompact] = useState(false);
  const total = items.length;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (activeIndex >= total) {
      setActiveIndex(0);
    }
  }, [activeIndex, total]);

  const getRelativeOffset = (idx) => {
    return (idx - activeIndex + total) % total;
  };

  return (
    <div className={`relative select-none ${className}`} role="region" aria-label={label}>
      {/* Bottom padding reserves clear vertical room for stacked background cards above controls */}
      <div className="pr-0 sm:pr-12 lg:pr-16 pb-12 sm:pb-10">
        <div className="grid grid-cols-1 items-stretch">
          {items.map((item, idx) => {
            const offset = getRelativeOffset(idx);
            const isActive = offset === 0;
            const visibleDepth = Math.min(offset, 2);

            const xOffset = isCompact ? 0 : offset === 0 ? 0 : visibleDepth * 28;
            const yOffset = offset === 0 ? 0 : visibleDepth * (isCompact ? 14 : 12);
            const scale = offset === 0 ? 1 : 1 - visibleDepth * 0.045;
            const zIndex = total - offset;
            const opacity = offset === 0 ? 1 : offset === 1 ? 0.92 : 0.78;

            return (
              <motion.div
                key={item.id || idx}
                style={{
                  zIndex,
                  transformOrigin: isCompact ? 'bottom center' : 'center right',
                }}
                initial={false}
                animate={{
                  x: xOffset,
                  y: yOffset,
                  scale,
                  opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 26,
                  mass: 0.9,
                }}
                drag={isActive ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) goNext();
                  else if (info.offset.x > 60) goPrev();
                }}
                onClick={() => {
                  if (!isActive) setActiveIndex(idx);
                }}
                className={`col-start-1 row-start-1 min-w-0 w-full h-full transition-shadow duration-300 ${
                  isActive
                    ? 'relative cursor-grab active:cursor-grabbing'
                    : 'cursor-pointer pointer-events-auto'
                }`}
                aria-hidden={!isActive}
              >
                <div className="relative w-full h-full overflow-hidden rounded-[28px] sm:rounded-[32px]">
                  <div className="h-full [&>*]:h-full">
                    {renderCard(item, { isActive, index: idx, activeIndex, total })}
                  </div>
                  {!isActive && (
                    <div
                      className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[32px] bg-black/25 backdrop-blur-[1px] transition-opacity duration-300"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Adobe-style Circular Arrow Controls & Step Indicators (always above card stack) */}
      <div className="relative z-40 mt-2 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id || idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View card ${idx + 1} of ${total}`}
                aria-current={active ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  active
                    ? 'w-9 bg-[#7655E8]'
                    : darkControls
                    ? 'w-2.5 bg-white/25 hover:bg-white/45'
                    : 'w-2.5 bg-black/15 hover:bg-black/35'
                }`}
              />
            );
          })}
          <span
            className={`ml-2 font-mono text-xs font-medium ${
              darkControls ? 'text-white/60' : 'text-[#777777]'
            }`}
          >
            0{activeIndex + 1} / 0{total}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous card"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 hover:scale-105 active:scale-95 ${
              darkControls
                ? 'border-white/20 bg-[#1A1A1F] text-white hover:border-[#7655E8] hover:bg-[#7655E8]'
                : 'border-black/10 bg-white text-[#111111] shadow-soft hover:border-[#7655E8] hover:bg-[#7655E8] hover:text-white'
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next card"
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 hover:scale-105 active:scale-95 ${
              darkControls
                ? 'border-white/20 bg-[#1A1A1F] text-white hover:border-[#7655E8] hover:bg-[#7655E8]'
                : 'border-black/10 bg-white text-[#111111] shadow-soft hover:border-[#7655E8] hover:bg-[#7655E8] hover:text-white'
            }`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
