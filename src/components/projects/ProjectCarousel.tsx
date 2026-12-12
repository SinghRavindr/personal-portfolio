
"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  ReactNode,
  PointerEvent,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  MoveHorizontal,
} from "lucide-react";

import { useReducedMotion } from "motion/react";

interface ProjectCarouselProps {
  children: ReactNode;
  titles: string[];
  gallery?: "projects" | "achievements";
}

export default function ProjectCarousel({
  children,
  titles,
  gallery = "projects",
}: ProjectCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();

  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);

  const pointer = useRef({
    down: false,
    moved: false,
    x: 0,
    scroll: 0,
  });

  const suppressClick = useRef(false);

  const slides = Children.toArray(children);
  const total = slides.length;

  const getNearest = useCallback(() => {
    const track = trackRef.current;

    if (!track) return 0;

    const trackRect =
      track.getBoundingClientRect();

    const center =
      trackRect.left + trackRect.width / 2;

    const items =
      track.querySelectorAll<HTMLElement>(
        "[data-carousel-slide]"
      );

    let closest = 0;
    let minDistance = Infinity;

    items.forEach((item, index) => {
      const rect = item.getBoundingClientRect();

      const distance = Math.abs(
        rect.left + rect.width / 2 - center
      );

      if (distance < minDistance) {
        closest = index;
        minDistance = distance;
      }
    });

    return closest;
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;

      if (!track) return;

      const target = Math.max(
        0,
        Math.min(total - 1, index)
      );

      const item =
        track.querySelectorAll<HTMLElement>(
          "[data-carousel-slide]"
        )[target];

      if (!item) return;

      const trackRect =
        track.getBoundingClientRect();

      const rect =
        item.getBoundingClientRect();

      const offset =
        rect.left -
        trackRect.left +
        rect.width / 2 -
        trackRect.width / 2;

      track.scrollTo({
        left: track.scrollLeft + offset,
        behavior: reducedMotion
          ? "instant"
          : "smooth",
      });

      setActive(target);
    },
    [total, reducedMotion]
  );

  useEffect(() => {
    const track = trackRef.current;

    if (!track) return;

    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        setActive(getNearest());
      });
    };

    track.addEventListener("scroll", update, {
      passive: true,
    });

    const observer = new ResizeObserver(update);

    observer.observe(track);

    return () => {
      track.removeEventListener("scroll", update);

      observer.disconnect();

      cancelAnimationFrame(frame);
    };
  }, [getNearest]);

  function handlePointerDown(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (
      event.pointerType !== "mouse" ||
      event.button !== 0
    ) {
      return;
    }

    const track = trackRef.current;

    if (!track) return;

    const target = event.target as HTMLElement;

    if (target.closest("button, input, select")) {
      return;
    }

    suppressClick.current = false;

    pointer.current = {
      down: true,
      moved: false,
      x: event.clientX,
      scroll: track.scrollLeft,
    };
  }

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (!pointer.current.down) return;

    const track = trackRef.current;

    if (!track) return;

    const distance =
      event.clientX - pointer.current.x;

    if (
      Math.abs(distance) > 7 &&
      !pointer.current.moved
    ) {
      pointer.current.moved = true;
      suppressClick.current = true;

      setDragging(true);

      track.setPointerCapture(event.pointerId);
    }

    if (pointer.current.moved) {
      track.scrollLeft =
        pointer.current.scroll - distance;
    }
  }

  function endDrag() {
    if (!pointer.current.down) return;

    const moved = pointer.current.moved;

    pointer.current.down = false;
    pointer.current.moved = false;

    setDragging(false);

    if (moved) {
      const nearest = getNearest();

      requestAnimationFrame(() => {
        goTo(nearest);
      });

      window.setTimeout(() => {
        suppressClick.current = false;
      }, 100);
    }
  }

  return (
    <div
      className={`project-carousel ${gallery === "achievements" ? "achievement-carousel" : ""}`}
      role="region"
      aria-label={gallery === "achievements" ? "Achievements carousel" : "Featured projects carousel"}
      aria-roledescription="carousel"
    >
      {/* Project counter */}

      <div className="mx-auto flex max-w-[840px] items-center justify-between px-5">

        <div className="flex items-center gap-3">

          <span className="h-px w-8 bg-violet-400/40" />

          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
            {gallery === "achievements" ? "Milestone Gallery" : "Project Gallery"}
          </span>

        </div>

        <div className="font-mono text-xs">

          <span className="text-violet-300">
            {String(active + 1).padStart(2, "0")}
          </span>

          <span className="mx-2 text-zinc-600">
            /
          </span>

          <span className="text-zinc-500">
            {String(total).padStart(2, "0")}
          </span>

        </div>

      </div>

      {/* Scrollable project track */}

      <div className="project-carousel-window">

        <div
          ref={trackRef}
          data-dragging={dragging}
          data-lenis-prevent
          tabIndex={0}
          aria-label={`Scroll through ${gallery}`}
          className="project-carousel-track"

          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}

          onPointerLeave={() => {
            if (!pointer.current.moved) {
              pointer.current.down = false;
            }
          }}

          onDragStart={(event) => {
            event.preventDefault();
          }}

          onClickCapture={(event) => {
            if (suppressClick.current) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}

          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) {
              return;
            }

            if (event.key === "ArrowRight") {
              event.preventDefault();
              goTo(active + 1);
            }

            if (event.key === "ArrowLeft") {
              event.preventDefault();
              goTo(active - 1);
            }

            if (event.key === "Home") {
              event.preventDefault();
              goTo(0);
            }

            if (event.key === "End") {
              event.preventDefault();
              goTo(total - 1);
            }
          }}
        >

          {slides.map((slide, index) => (

            <div
              key={index}
              data-carousel-slide
              data-active={active === index}
              className="project-carousel-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}: ${titles[index]}`}
            >

              {slide}

            </div>

          ))}

        </div>

      </div>

      {/* Navigation controls */}

      <div className="mx-auto flex max-w-[840px] items-center justify-between gap-4 px-5">

        <button
          type="button"
          aria-label={gallery === "achievements" ? "Previous achievement" : "Previous project"}
          disabled={active === 0}
          onClick={() => goTo(active - 1)}
          className="project-carousel-arrow"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="flex flex-col items-center gap-3">

          <div className="flex items-center gap-2">

            {slides.map((_, index) => (

              <button
                key={index}
                type="button"
                aria-label={`Show ${titles[index]}`}
                aria-current={active === index}
                data-active={active === index}
                onClick={() => goTo(index)}
                className="project-carousel-dot"
              />

            ))}

          </div>

          <div className="flex items-center gap-2 text-zinc-500">

            <MoveHorizontal size={13} />

            <span className="font-mono text-[9px] uppercase tracking-[0.15em]">
              Drag or swipe to explore
            </span>

          </div>

        </div>

        <button
          type="button"
          aria-label={gallery === "achievements" ? "Next achievement" : "Next project"}
          disabled={active === total - 1}
          onClick={() => goTo(active + 1)}
          className="project-carousel-arrow"
        >
          <ArrowRight size={20} />
        </button>

      </div>

    </div>
  );
}

