"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface Props {
  leftWidth: number;
  onResize: (width: number) => void;
  minWidth?: number;
  maxWidthPercent?: number;
}

export default function ResizableSplitPane({
  leftWidth,
  onResize,
  minWidth = 300,
  maxWidthPercent = 70,
}: Props) {
  const [dragging, setDragging] = useState(false);
  const parentRef = useRef<HTMLDivElement | null>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    parentRef.current = (e.target as HTMLElement).parentElement as HTMLDivElement;
    setDragging(true);
  }, []);

  useEffect(() => {
    if (!dragging) return;

    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      rafId = requestAnimationFrame(() => {
        if (!parentRef.current) return;
        const rect = parentRef.current.getBoundingClientRect();
        const width = e.clientX - rect.left;
        const maxWidth = rect.width * (maxWidthPercent / 100);
        onResize(Math.max(minWidth, Math.min(width, maxWidth)));
      });
    };

    const handleMouseUp = () => {
      setDragging(false);
      parentRef.current = null;
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    document.body.style.userSelect = "none";
    document.body.style.cursor = "col-resize";

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
      cancelAnimationFrame(rafId);
    };
  }, [dragging, onResize, minWidth, maxWidthPercent]);

  return (
    <div
      className="w-[4px] cursor-col-resize bg-lc-border hover:bg-lc-blue active:bg-lc-blue shrink-0 transition-colors"
      onMouseDown={handleMouseDown}
    />
  );
}
