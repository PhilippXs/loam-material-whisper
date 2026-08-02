import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

const beforeImage = "/before-after/before.png";
const afterImage = "/before-after/after.png";

export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  // Global listeners while dragging (mouse + touch), so the drag keeps
  // tracking even when the cursor leaves the frame.
  useEffect(() => {
    if (!dragging) return;

    const onMouseMove = (e: MouseEvent) => updateFromClientX(e.clientX);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
    };
    const stop = () => setDragging(false);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", stop);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", stop);
    };
  }, [dragging, updateFromClientX]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 2));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 2));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <section className="w-full py-24">
      <div className="mx-auto w-full max-w-[1600px] px-6 md:px-10 lg:px-12">
        {/* Section header — aligned to the narrower content container */}
        <div className="mx-auto mb-10 w-full max-w-[1180px]">
          <Reveal>
            <p className="label-mono text-brass-deep">Before / After</p>
            <h2 className="display-xl mt-5 text-[30px] text-ink sm:text-[40px]">
              Transform your interior
            </h2>
          </Reveal>
        </div>

        {/* Comparison frame */}
        <Reveal delay={120}>
          <div
            ref={frameRef}
            className="relative aspect-[3/2] w-full select-none overflow-hidden bg-plaster-deep"
          >
            {/* After (base layer, full) */}
            <img
              src={afterImage}
              alt="The same room after Studio Loam's interior design, fully decorated"
              className="absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />

            {/* Before (top layer, clipped to the divider position) */}
            <div
              className="absolute inset-0 h-full overflow-hidden"
              style={{ width: `${position}%` }}
            >
              <img
                src={beforeImage}
                alt="The room before design, empty and undecorated"
                // Keep the before image sized to the frame, not the clip, so
                // it stays aligned with the after image beneath it.
                style={{ width: frameRef.current?.clientWidth ?? "100%" }}
                className="h-full max-w-none object-cover"
                draggable={false}
              />
            </div>

            {/* Corner labels */}
            <span className="label-mono pointer-events-none absolute bottom-4 left-4 text-paper/80 mix-blend-difference">
              Before
            </span>
            <span className="label-mono pointer-events-none absolute bottom-4 right-4 text-brass">
              After
            </span>

            {/* Divider + handle */}
            <div
              className="absolute inset-y-0 z-10 flex items-center justify-center"
              style={{ left: `${position}%`, transform: "translateX(-50%)" }}
            >
              <div className="pointer-events-none absolute inset-y-0 w-px bg-brass" />
              <button
                type="button"
                role="slider"
                aria-label="Drag to compare before and after"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(position)}
                aria-orientation="vertical"
                onMouseDown={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onTouchStart={() => setDragging(true)}
                onKeyDown={onKeyDown}
                className="relative flex h-11 w-11 cursor-ew-resize items-center justify-center rounded-full border border-brass bg-plaster-deep text-brass-deep shadow-sm transition-colors hover:bg-brass hover:text-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2"
              >
                <span aria-hidden="true" className="text-[13px] leading-none tracking-tight">
                  {"‹ ›"}
                </span>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
