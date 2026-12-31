"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { Button } from "@/components/ui/button";

const ACTION_WIDTH = 96;
const ACTION_GAP = 8;
const OPEN_OFFSET = -(ACTION_WIDTH + ACTION_GAP);
const OPEN_THRESHOLD = 48;
const CLICK_SLOP = 10;

interface SwipeToDeleteProps {
  label: string;
  onDelete: () => void;
  children: ReactNode;
}

export function SwipeToDelete({
  label,
  onDelete,
  children,
}: SwipeToDeleteProps) {
  const slideRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const startY = useRef(0);
  const startOffset = useRef(0);
  const dragging = useRef(false);
  const swiped = useRef(false);
  const offsetRef = useRef(0);
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const isOpen = offset <= -OPEN_THRESHOLD;
  const isRevealed = offset < 0;

  function applyOffset(nextOffset: number, animate: boolean) {
    const clampedOffset = Math.min(0, Math.max(OPEN_OFFSET, nextOffset));
    offsetRef.current = clampedOffset;

    if (slideRef.current) {
      slideRef.current.style.transition = animate
        ? "transform 180ms ease"
        : "none";
      slideRef.current.style.transform = `translateX(${clampedOffset}px)`;
    }

    setOffset(clampedOffset);
  }

  function stopDragging() {
    dragging.current = false;
  }

  function capturePointer(event: PointerEvent<HTMLDivElement>) {
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Some environments do not support pointer capture.
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) {
      return;
    }

    startX.current = event.clientX;
    startY.current = event.clientY;
    startOffset.current = offsetRef.current;
    dragging.current = true;
    swiped.current = false;
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging.current) {
      return;
    }

    const deltaX = event.clientX - startX.current;
    const deltaY = event.clientY - startY.current;

    if (!swiped.current) {
      if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > CLICK_SLOP) {
        stopDragging();
        setIsDragging(false);
        applyOffset(
          startOffset.current <= -OPEN_THRESHOLD ? OPEN_OFFSET : 0,
          true
        );
        return;
      }

      if (Math.abs(deltaX) < CLICK_SLOP) {
        return;
      }

      swiped.current = true;
      setIsDragging(true);
      capturePointer(event);
    }

    event.preventDefault();
    applyOffset(startOffset.current + deltaX, false);
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!dragging.current) {
      return;
    }

    stopDragging();
    setIsDragging(false);

    const deltaX = event.clientX - startX.current;
    const releaseOffset = Math.min(
      0,
      Math.max(OPEN_OFFSET, startOffset.current + deltaX)
    );

    if (!swiped.current && Math.abs(deltaX) < CLICK_SLOP) {
      applyOffset(
        startOffset.current <= -OPEN_THRESHOLD ? OPEN_OFFSET : 0,
        true
      );
      return;
    }

    swiped.current = true;
    applyOffset(releaseOffset <= -OPEN_THRESHOLD ? OPEN_OFFSET : 0, true);
  }

  function handleCardClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (swiped.current || offsetRef.current < 0) {
      event.preventDefault();
      event.stopPropagation();
      swiped.current = false;

      if (offsetRef.current < 0 && !dragging.current) {
        applyOffset(0, true);
      }
    }
  }

  useEffect(() => {
    const slide = slideRef.current;
    if (!slide) {
      return;
    }

    function preventNativeDrag(event: DragEvent) {
      event.preventDefault();
    }

    slide.addEventListener("dragstart", preventNativeDrag);
    return () => {
      slide.removeEventListener("dragstart", preventNativeDrag);
    };
  }, []);

  return (
    <div className="relative rounded-2xl">
      <div
        className={`absolute inset-y-0 right-0 flex w-24 items-stretch ${
          isRevealed ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <Button
          type="button"
          variant="destructive"
          onClick={onDelete}
          aria-label={`Delete ${label}`}
          tabIndex={isRevealed ? 0 : -1}
          className="h-full w-full rounded-2xl bg-red-600 text-white hover:bg-red-500"
        >
          Delete
        </Button>
      </div>
      <div
        ref={slideRef}
        className="relative touch-pan-y overflow-hidden rounded-2xl select-none"
        style={{
          transform: `translateX(${offset}px)`,
          transition: isDragging ? "none" : "transform 180ms ease",
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          stopDragging();
          setIsDragging(false);
          applyOffset(
            startOffset.current <= -OPEN_THRESHOLD ? OPEN_OFFSET : 0,
            true
          );
        }}
        onClickCapture={handleCardClickCapture}
      >
        {children}
      </div>
      <span className="sr-only">
        Swipe left to reveal delete for {label}
        {isOpen ? ". Delete is available." : ""}
      </span>
    </div>
  );
}
