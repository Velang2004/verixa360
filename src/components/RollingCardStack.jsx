import React, { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const DESKTOP_WIDTHS = ["100%", "92%", "84%", "76%"];
const DESKTOP_OFFSETS = [0, 34, 68, 102];

const MOBILE_WIDTHS = ["100%", "94%", "88%", "82%"];
const MOBILE_OFFSETS = [0, 22, 44, 66];

export default function RollingCardStack({
  cards = [],
  autoPlay = false,
  autoPlayInterval = 4500,
  showPagination = true,
  onCardChange,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 768px)").matches
      : false
  );

  const totalCards = cards.length;
  const firstCardId = totalCards > 0 ? cards[0].id : "";

  useEffect(() => {
    setActiveIndex(0);
  }, [totalCards, firstCardId]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const media = window.matchMedia("(max-width: 768px)");
    const handleChange = () => setIsMobile(media.matches);
    handleChange();
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const safeIndex = totalCards > 0 ? activeIndex % totalCards : 0;

  const notifyChange = useCallback(
    (nextIndex) => {
      if (onCardChange && cards[nextIndex]) {
        onCardChange(nextIndex, cards[nextIndex]);
      }
    },
    [cards, onCardChange]
  );

  const handleNext = useCallback(() => {
    if (totalCards <= 1) return;
    setActiveIndex((prev) => {
      const next = (prev + 1) % totalCards;
      notifyChange(next);
      return next;
    });
  }, [totalCards, notifyChange]);

  const handlePrev = useCallback(() => {
    if (totalCards <= 1) return;
    setActiveIndex((prev) => {
      const next = (prev - 1 + totalCards) % totalCards;
      notifyChange(next);
      return next;
    });
  }, [totalCards, notifyChange]);

  const handleSelect = useCallback(
    (index) => {
      if (index === safeIndex || totalCards <= 1) return;
      setActiveIndex(index);
      notifyChange(index);
    },
    [safeIndex, totalCards, notifyChange]
  );

  useEffect(() => {
    if (!autoPlay || totalCards <= 1) return undefined;
    const timer = setInterval(handleNext, autoPlayInterval);
    return () => clearInterval(timer);
  }, [autoPlay, autoPlayInterval, handleNext, totalCards]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleEnquireClick = (e, serviceTitle) => {
    e.stopPropagation();
    window.dispatchEvent(
      new CustomEvent("verixa-open-enquiry", { detail: { serviceTitle } })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (totalCards === 0) return null;

  const widths = isMobile ? MOBILE_WIDTHS : DESKTOP_WIDTHS;
  const offsets = isMobile ? MOBILE_OFFSETS : DESKTOP_OFFSETS;
  const visibleTiers = Math.min(4, totalCards);

  return (
    <div
      className="services-stack"
      role="region"
      aria-label="Verification services interactive card stack"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="services-stack__stage">
        {cards.map((card, index) => {
          const relativePos = (index - safeIndex + totalCards) % totalCards;
          const isVisible = relativePos < visibleTiers;
          const isTop = relativePos === 0;
          const tier = isVisible ? relativePos : visibleTiers - 1;
          const targetWidth = widths[tier];
          const yOffset = offsets[tier];
          const zIndex = isVisible ? visibleTiers - relativePos + 10 : 0;
          const opacity = !isVisible ? 0 : Math.max(0.55, 1 - relativePos * 0.12);
          const scale = isVisible ? 1 - relativePos * 0.015 : 0.92;
          const IconComponent = card.icon;
          const formattedNum = String(index + 1).padStart(2, "0");
          const formattedTotal = String(totalCards).padStart(2, "0");

          return (
            <motion.article
              key={card.id}
              aria-hidden={!isVisible}
              onClick={() => {
                if (!isTop && isVisible) {
                  handleSelect(index);
                }
              }}
              drag={isTop && totalCards > 1 && !prefersReducedMotion ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDragEnd={(_, info) => {
                if (info.offset.x < -75 || info.velocity.x < -380) {
                  handleNext();
                } else if (info.offset.x > 75 || info.velocity.x > 380) {
                  handlePrev();
                }
              }}
              initial={false}
              animate={{
                width: targetWidth,
                y: -yOffset,
                x: "-50%",
                scale,
                opacity,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.15 }
                  : {
                      type: "spring",
                      stiffness: 320,
                      damping: 30,
                      mass: 0.85,
                    }
              }
              style={{
                zIndex,
                left: "50%",
                pointerEvents: isVisible ? "auto" : "none",
              }}
              whileDrag={{ cursor: "grabbing", scale: 0.99 }}
              className={`services-stack__card ${
                isTop ? "is-top" : "is-stacked"
              }`}
            >
              {/* Top Header Bar */}
              <div className="services-stack__card-bar">
                <div className="services-stack__card-meta">
                  {IconComponent && (
                    <span className="services-stack__card-icon" aria-hidden="true">
                      <IconComponent size={17} strokeWidth={1.7} />
                    </span>
                  )}
                  <span className="services-stack__card-caption">
                    {card.caption}
                  </span>
                </div>
                <span className="services-stack__card-count">
                  {formattedNum} / {formattedTotal}
                </span>
              </div>

              {/* Card Content Body (No Images) */}
              <div className="services-stack__card-body">
                <div className="services-stack__card-copy">
                  <span className="services-stack__card-tag">
                    Verification Scope
                  </span>
                  <h3 className="services-stack__card-title">{card.title}</h3>
                  <p className="services-stack__card-desc">
                    {card.description}
                  </p>
                </div>

                <div className="services-stack__card-footer">
                  <span className="services-stack__card-hint">
                    {totalCards > 1
                      ? "Drag card or click stacked layers to explore"
                      : "Selected verification service"}
                  </span>
                  <button
                    type="button"
                    className="services-stack__cta"
                    onClick={(e) => handleEnquireClick(e, card.title)}
                  >
                    <span>Request Scope</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Controls & Pagination */}
      {showPagination && totalCards > 1 && (
        <div className="services-stack__controls">
          <div className="services-stack__nav-group">
            <button
              type="button"
              onClick={handlePrev}
              className="services-stack__nav-btn"
              aria-label="Previous verification service"
            >
              <ChevronLeft size={18} />
            </button>

            <div
              className="services-stack__dots"
              role="tablist"
              aria-label="Service cards pagination"
            >
              {cards.map((card, i) => {
                const isActive = i === safeIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelect(i)}
                    className={`services-stack__dot ${
                      isActive ? "is-active" : ""
                    }`}
                    aria-label={`View ${card.title}`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="services-stack__nav-btn"
              aria-label="Next verification service"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
