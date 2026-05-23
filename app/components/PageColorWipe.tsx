"use client";

import { useEffect } from "react";
import {
  PAGE_WIPE_FADE_MS,
  type WipeTransitionPayload,
  WIPE_TRANSITION_STORAGE_KEY,
} from "@/app/components/wipeTransition";

type PageColorWipeProps = {
  nodeId: string;
  fallbackColor: string;
};

function parsePayload(value: string | null): WipeTransitionPayload | null {
  if (!value) {
    return null;
  }

  try {
    const parsed = JSON.parse(value) as Partial<WipeTransitionPayload>;

    if (
      typeof parsed.nodeId !== "string" ||
      typeof parsed.color !== "string"
    ) {
      return null;
    }

    return {
      nodeId: parsed.nodeId,
      color: parsed.color,
    };
  } catch {
    return null;
  }
}

export function PageColorWipe({ nodeId, fallbackColor }: PageColorWipeProps) {
  useEffect(() => {
    const payload = parsePayload(
      window.sessionStorage.getItem(WIPE_TRANSITION_STORAGE_KEY),
    );

    if (!payload || payload.nodeId !== nodeId) {
      window.sessionStorage.removeItem(WIPE_TRANSITION_STORAGE_KEY);
      return;
    }

    const overlay = document.createElement("div");
    overlay.className = "page-color-wipe";
    overlay.setAttribute("aria-hidden", "true");
    overlay.style.backgroundColor = payload.color || fallbackColor;
    overlay.style.animationDuration = `${PAGE_WIPE_FADE_MS}ms`;
    document.body.append(overlay);

    const removeOverlay = () => {
      window.sessionStorage.removeItem(WIPE_TRANSITION_STORAGE_KEY);
      overlay.remove();
    };
    overlay.addEventListener("animationend", removeOverlay, { once: true });

    const timeout = window.setTimeout(() => {
      removeOverlay();
    }, PAGE_WIPE_FADE_MS);

    return () => {
      window.clearTimeout(timeout);
      overlay.removeEventListener("animationend", removeOverlay);
      overlay.remove();
    };
  }, [fallbackColor, nodeId]);

  return null;
}
