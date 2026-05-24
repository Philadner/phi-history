"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type LightboxImage = {
  alt: string;
  src: string;
};

type ImageLightboxProps = {
  children: ReactNode;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.35;

function clampZoom(value: number) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
}

export function ImageLightbox({ children }: ImageLightboxProps) {
  const [image, setImage] = useState<LightboxImage | null>(null);
  const [zoom, setZoom] = useState(1);
  const portalTarget =
    typeof document === "undefined" ? null : document.body;

  const closeLightbox = () => {
    setImage(null);
    setZoom(1);
  };

  useEffect(() => {
    if (!image) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [image]);

  return (
    <>
      <div
        onClick={(event) => {
          const target = event.target;
          if (!(target instanceof HTMLImageElement)) {
            return;
          }

          const src = target.currentSrc || target.src;
          if (!src) {
            return;
          }

          setImage({
            alt: target.alt,
            src,
          });
          setZoom(1);
        }}
      >
        {children}
      </div>

      {portalTarget && image
        ? createPortal(
            <div
              className="image-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={image.alt || "Image preview"}
              onClick={closeLightbox}
              onWheel={(event) => {
                event.preventDefault();
                setZoom((currentZoom) =>
                  clampZoom(
                    currentZoom + (event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP),
                  ),
                );
              }}
            >
              <button
                type="button"
                className="image-lightbox-close"
                aria-label="Close image preview"
                onClick={closeLightbox}
              >
                X
              </button>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                className="image-lightbox-img"
                style={
                  {
                    "--image-zoom": zoom,
                  } as React.CSSProperties
                }
                onClick={(event) => {
                  event.stopPropagation();
                  setZoom((currentZoom) =>
                    currentZoom > 1 ? 1 : clampZoom(currentZoom + 1),
                  );
                }}
              />
            </div>,
            portalTarget,
          )
        : null}
    </>
  );
}
