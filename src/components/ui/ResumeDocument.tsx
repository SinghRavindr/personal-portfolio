"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import {
  Minus,
  Plus,
  Maximize,
  Minimize,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  FileText,
  LoaderCircle,
} from "lucide-react";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function ResumeDocument({
  file,
}: {
  file: string;
}) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const documentRef = useRef<HTMLDivElement>(null);

  const [width, setWidth] = useState(800);
  const [zoom, setZoom] = useState(100);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const element = documentRef.current;

    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.max(200, entry.contentRect.width - 24));
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleFullscreen() {
      setFullscreen(
        document.fullscreenElement === viewerRef.current
      );
    }

    document.addEventListener(
      "fullscreenchange",
      handleFullscreen
    );

    return () =>
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreen
      );
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await viewerRef.current?.requestFullscreen();
      }
    } catch {
      window.open(file, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <div
      ref={viewerRef}
      className="resume-viewer"
    >
      <div className="resume-toolbar">
        <div className="flex items-center gap-2">
          <FileText size={18} className="text-violet-400" />

          <span className="text-xs font-medium text-zinc-300">
            Ravindra Singh — Resume
          </span>
        </div>

        <div className="resume-controls">
          <button
            type="button"
            aria-label="Zoom out"
            title="Zoom out"
            disabled={zoom <= 50}
            onClick={() =>
              setZoom((value) => Math.max(50, value - 10))
            }
          >
            <Minus size={17} />
          </button>

          <span className="min-w-12 text-center font-mono text-xs">
            {zoom}%
          </span>

          <button
            type="button"
            aria-label="Zoom in"
            title="Zoom in"
            disabled={zoom >= 180}
            onClick={() =>
              setZoom((value) => Math.min(180, value + 10))
            }
          >
            <Plus size={17} />
          </button>

          <button
            type="button"
            title="Reset zoom"
            aria-label="Reset zoom"
            onClick={() => setZoom(100)}
          >
            <RotateCcw size={16} />
          </button>

          <button
            type="button"
            title="Toggle fullscreen"
            aria-label="Toggle fullscreen"
            onClick={toggleFullscreen}
          >
            {fullscreen ? (
              <Minimize size={17} />
            ) : (
              <Maximize size={17} />
            )}
          </button>
        </div>
      </div>

      <div
        ref={documentRef}
        className="resume-document"
        data-lenis-prevent
      >
        <div className="resume-paper">
          <Document
            file={file}
            onLoadSuccess={({ numPages }) => {
              setTotalPages(numPages);
              setPage(1);
            }}
            loading={
              <div className="flex min-h-80 items-center justify-center gap-3 text-zinc-400">
                <LoaderCircle
                  size={20}
                  className="animate-spin"
                />
                Loading resume...
              </div>
            }
            error={
              <div className="p-12 text-center text-zinc-400">
                Unable to preview the resume.{" "}
                <a
                  href={file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-400 underline"
                >
                  Open PDF directly
                </a>
              </div>
            }
          >
            <Page
              pageNumber={page}
              width={Math.min(width, 850)}
              scale={zoom / 100}
              renderTextLayer
              renderAnnotationLayer
            />
          </Document>
        </div>
      </div>

      <div className="resume-pagination">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => setPage((value) => value - 1)}
        >
          <ChevronLeft size={18} />
        </button>

        <span>
          Page {page} of {totalPages || "—"}
        </span>

        <button
          type="button"
          aria-label="Next page"
          disabled={!totalPages || page >= totalPages}
          onClick={() => setPage((value) => value + 1)}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}