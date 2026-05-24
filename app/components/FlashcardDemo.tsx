"use client";

import { useMemo, useState } from "react";
import { FlashcardStack } from "@/app/components/FlashcardStack";
import {
  getDemoFlashcards,
  type FlashcardStatus,
} from "@/app/data/flashcards";

export function FlashcardDemo() {
  const demoCards = useMemo(() => getDemoFlashcards(8), []);
  const [statusById, setStatusById] = useState<
    Record<string, FlashcardStatus | undefined>
  >({});
  const [focusedNodeId, setFocusedNodeId] = useState(demoCards[0]?.nodeId ?? "");

  const markCard = (cardId: string, status: FlashcardStatus) => {
    setStatusById((currentStatus) => ({
      ...currentStatus,
      [cardId]: status,
    }));
  };

  const focusedCard = demoCards.find((card) => card.nodeId === focusedNodeId);

  return (
    <main className="flashcard-demo-page">
      <section className="flashcard-demo-copy">
        <p className="eyebrow">Demo</p>
        <h1>Flashcard Stack</h1>
        <p>
          Tap a card to flip it. Swipe left for known, swipe right for revise.
          The demo keeps score while you move through the stack.
        </p>
        <div className="flashcard-demo-node">
          <span>Focused node</span>
          <strong>{focusedCard?.nodeName ?? "None"}</strong>
        </div>
      </section>

      <FlashcardStack
        cards={demoCards}
        emptyMessage="You finished the demo stack."
        onFocusNode={setFocusedNodeId}
        onMark={markCard}
        statusById={statusById}
        title="Sample revision cards"
      />
    </main>
  );
}
