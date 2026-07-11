"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { Flashcard, FlashcardStatus } from "@/app/data/flashcards";

type FlashcardStackProps = {
  cards: Flashcard[];
  emptyMessage: string;
  layout?: "stack" | "list";
  onFocusNode?: (nodeId: string) => void;
  onMark: (cardId: string, status: FlashcardStatus) => void;
  removesKnownCards?: boolean;
  statusById: Record<string, FlashcardStatus | undefined>;
  title: string;
};

const SWIPE_THRESHOLD = 96;

export function FlashcardStack({
  cards,
  emptyMessage,
  layout = "stack",
  onFocusNode,
  onMark,
  removesKnownCards = false,
  statusById,
  title,
}: FlashcardStackProps) {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{
    pointerId: number;
    x: number;
    y: number;
  } | null>(null);

  const activeIndex = Math.min(index, Math.max(0, cards.length - 1));
  const activeCard = cards[activeIndex] ?? null;
  const activeNodeId = activeCard?.nodeId ?? null;
  const knownCount = useMemo(
    () => cards.filter((card) => statusById[card.id] === "known").length,
    [cards, statusById],
  );
  const reviseCount = useMemo(
    () => cards.filter((card) => statusById[card.id] === "revise").length,
    [cards, statusById],
  );

  useEffect(() => {
    if (activeNodeId) {
      onFocusNode?.(activeNodeId);
    }
  }, [activeNodeId, onFocusNode]);

  const moveNext = () => {
    setIndex((currentIndex) => Math.min(currentIndex + 1, cards.length));
    setIsFlipped(false);
    setDragX(0);
  };

  const markCard = (status: FlashcardStatus) => {
    if (!activeCard) {
      return;
    }

    onMark(activeCard.id, status);
    setIsFlipped(false);
    if (removesKnownCards && status === "known") {
      setDragX(0);
    } else {
      setDragX(status === "known" ? -420 : 420);
      window.setTimeout(moveNext, 130);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!activeCard) {
      return;
    }

    dragStartRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragStartRef.current || dragStartRef.current.pointerId !== event.pointerId) {
      return;
    }

    setDragX(event.clientX - dragStartRef.current.x);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragStartRef.current || dragStartRef.current.pointerId !== event.pointerId) {
      return;
    }

    const dx = event.clientX - dragStartRef.current.x;
    const dy = event.clientY - dragStartRef.current.y;
    dragStartRef.current = null;
    setIsDragging(false);

    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      markCard(dx < 0 ? "known" : "revise");
      return;
    }

    setDragX(0);

    if (Math.hypot(dx, dy) < 8) {
      setIsFlipped((current) => !current);
    }
  };

  const handlePointerCancel = () => {
    dragStartRef.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  const progress = cards.length === 0 ? 0 : Math.min(activeIndex + 1, cards.length);
  const rotate = dragX / 22;
  const swipeIntent =
    dragX < -36 ? "known" : dragX > 36 ? "revise" : statusById[activeCard?.id ?? ""];
  const visibleCards = layout === "list" ? cards : cards.slice(activeIndex, activeIndex + 3);

  return (
    <section
      className={[
        "flashcard-panel",
        layout === "list" ? "flashcard-panel-list" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={title}
    >
      <div className="flashcard-panel-header">
        <div>
          <p className="eyebrow">Flashcards</p>
          <h2>{title}</h2>
        </div>
        <div className="flashcard-stats" aria-label="Flashcard progress">
          <span>{knownCount} known</span>
          <span>{reviseCount} revise</span>
        </div>
      </div>

      {activeCard ? (
        <>
          <div
            className={[
              "flashcard-stack",
              layout === "list" ? "is-list" : "",
              isDragging ? "is-dragging" : "",
              isFlipped ? "is-flipped" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {visibleCards.map((card, cardOffset) => {
              const isTop = layout === "list" || cardOffset === 0;
              const isActiveListCard = layout === "list" && card.id === activeCard.id;

              return (
                <button
                  key={card.id}
                  type="button"
                  className={[
                    "flashcard",
                    isTop ? "is-top" : "",
                    isActiveListCard ? "is-active-list-card" : "",
                    isTop && swipeIntent ? `is-${swipeIntent}` : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={
                    {
                      "--card-color": card.topicColor,
                      "--card-offset": cardOffset,
                      "--drag-x": isTop ? `${dragX}px` : "0px",
                      "--drag-rotate": isTop ? `${rotate}deg` : "0deg",
                    } as CSSProperties
                  }
                  disabled={layout !== "list" && !isTop}
                  onPointerCancel={handlePointerCancel}
                  onPointerDown={layout === "stack" && isTop ? handlePointerDown : undefined}
                  onPointerMove={layout === "stack" && isTop ? handlePointerMove : undefined}
                  onPointerUp={layout === "stack" && isTop ? handlePointerUp : undefined}
                  onClick={
                    layout === "list"
                      ? () => {
                          setIndex(cardOffset);
                          setIsFlipped((current) =>
                            card.id === activeCard.id ? !current : false,
                          );
                          onFocusNode?.(card.nodeId);
                        }
                      : undefined
                  }
                >
                  <span className="flashcard-face flashcard-front">
                    <span className="flashcard-meta">
                      {card.topicName} / {card.nodeName}
                    </span>
                    <strong>{card.question}</strong>
                  </span>
                  <span className="flashcard-face flashcard-back">
                    <span className="flashcard-meta">Answer</span>
                    <strong>{card.answer}</strong>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flashcard-actions">
            <button type="button" onClick={() => markCard("known")}>
              I know this
            </button>
            <span>
              {progress}/{cards.length}
            </span>
            <button type="button" onClick={() => markCard("revise")}>
              Need revise
            </button>
          </div>
        </>
      ) : (
        <p className="flashcard-empty">{emptyMessage}</p>
      )}
    </section>
  );
}
