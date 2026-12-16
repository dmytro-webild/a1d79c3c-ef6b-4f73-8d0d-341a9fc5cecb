import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ChevronLeft, ChevronRight, ShoppingBag, Check, Clock } from "lucide-react";
import Media from "@/components/kit/Media";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SpatialCardItem = {
  id: string;
  title: string;
  serif?: string;
  category: "service" | "course";
  price: string;
  priceValue: number;
  duration?: string;
  badge?: string;
  description: string;
  features?: string[];
  imageSrc: string;
  imageAlt?: string;
};

export type SpatialCardSliderProps = {
  items: SpatialCardItem[];
  curve?: number;
  autoplay?: number;
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
  className?: string;
  onAddToCart?: (item: SpatialCardItem, openCart: boolean) => void;
  addedId?: string | null;
};

const EASE = CustomEase.create("spatial-card-slider", "M0,0 C0.25,0.1 0,1 1,1");
const MIN_CARDS = 7;

const wrap = (value: number, size: number) => ((value % size) + size) % size;

export default function SpatialCardSlider({
  items,
  curve = 30,
  autoplay = 0,
  prevLabel = "Prev",
  nextLabel = "Next",
  ariaLabel = "Services 3D Carousel",
  className,
  onAddToCart,
  addedId,
}: SpatialCardSliderProps) {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);

  const total = items.length;
  const count = total ? total * Math.ceil(MIN_CARDS / total) : 0;
  const cards = Array.from({ length: count }, (_, i) => items[i % total]);

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, count).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !els.length || count === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let width = 0;
    let radius = 0;
    let step = 0;
    let shown = -1;
    let visible = false;
    const drag = { on: false, x: 0, start: 0, lx: 0, lt: 0, v: 0 };

    const measure = () => {
      if (!els[0]) return;
      width = els[0].offsetWidth;
      const gap = width * 0.08;
      step = ((window.matchMedia("(max-width: 767px)").matches ? curve * 1.4 : curve) * Math.PI) / 180;
      radius = (width + gap) / (2 * Math.sin(step / 2));
    };

    const render = () => {
      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, count);
        if (offset > count / 2) offset -= count;
        const angle = offset * step;
        const fade = Math.min(Math.max(3 - Math.abs(offset), 0), 1);
        el.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${((1 - Math.cos(angle)) * radius).toFixed(2)}px) rotateY(${((-angle * 180) / Math.PI).toFixed(3)}deg)`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade > 0 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));
      });
      if (total > 0) {
        const now = wrap(Math.round(state.pos), total);
        if (now !== shown) {
          shown = now;
          setActive(now);
        }
      }
    };

    let target = 0;
    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, { pos: next, duration: reduce ? 0 : duration, ease: EASE, onUpdate: render });
    };

    goRef.current = (delta) => tweenTo((drag.on ? Math.round(state.pos) : target) + delta, 1);
    goToRef.current = (index) => {
      if (total === 0) return;
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 1);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      // If clicking inside a button, don't initiate drag
      if ((event.target as HTMLElement).closest("button")) return;

      gsap.killTweensOf(state);
      stage.setPointerCapture(event.pointerId);
      drag.on = true;
      drag.x = drag.lx = event.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      stage.dataset.dragging = "true";
    };

    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      drag.v = drag.v * 0.6 + ((event.clientX - drag.lx) / dt) * 0.4;
      drag.lx = event.clientX;
      drag.lt = now;
      state.pos = drag.start - (event.clientX - drag.x) / (width * 1.08);
      render();
    };

    const onUp = () => {
      if (!drag.on) return;
      drag.on = false;
      stage.dataset.dragging = "false";
      const fling = performance.now() - drag.lt < 100 ? (-drag.v * 260) / (width * 1.08) : 0;
      tweenTo(Math.round(state.pos + Math.max(Math.min(fling, 3), -3)), 0.9);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const resize = new ResizeObserver(() => {
      measure();
      render();
    });

    const timer =
      autoplay > 0 && !reduce
        ? window.setInterval(() => {
            if (visible && !drag.on && !gsap.isTweening(state) && !document.hidden) goRef.current(1);
          }, autoplay * 1000)
        : 0;

    measure();
    render();
    observer.observe(stage);
    if (els[0]) resize.observe(els[0]);

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    return () => {
      window.clearInterval(timer);
      gsap.killTweensOf(state);
      observer.disconnect();
      resize.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [count, total, curve, autoplay]);

  if (total === 0) return null;

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
      <section
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        className={cn("flex w-full flex-col items-center gap-[clamp(1.5rem,4svh,2.5rem)] overflow-x-clip py-4", className)}
      >
        <div
          ref={stageRef}
          data-demo-stage
          data-dragging="false"
          className="grid w-full cursor-grab touch-pan-y select-none place-items-center [perspective:120em] data-[dragging=true]:cursor-grabbing"
        >
          {cards.map((item, i) => {
            const isCurrentActive = i % total === active;
            return (
              <div
                key={i}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                aria-hidden={!isCurrentActive}
                className={cn(
                  "flex w-[18em] sm:w-[22em] md:w-[25em] flex-col overflow-hidden rounded-[var(--radius-card)] border border-border/70 bg-card p-4 text-card-foreground shadow-xl transition-shadow duration-300 will-change-transform [grid-area:1/1]",
                  isCurrentActive ? "ring-2 ring-primary/40 shadow-2xl" : "opacity-90"
                )}
              >
                {/* Media Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt || item.title}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent pointer-events-none" />

                  {/* Category & Badge Tags */}
                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 pointer-events-none">
                    <span className="rounded-[var(--radius-image)] bg-background/90 backdrop-blur-md px-2.5 py-0.5 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground border border-border/60">
                      {item.category === "course" ? "Academy Course" : "Lash Service"}
                    </span>
                    {item.badge && (
                      <span className="rounded-[var(--radius-image)] bg-primary text-primary-foreground px-2.5 py-0.5 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-bold shadow-sm">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Duration tag */}
                  {item.duration && (
                    <div className="absolute bottom-2.5 left-3 flex items-center gap-1 text-[length:var(--text-small)] text-foreground/90 bg-background/80 backdrop-blur-md px-2.5 py-0.5 rounded-[var(--radius-image)] border border-border/50 pointer-events-none">
                      <Clock className="h-3 w-3 text-accent" />
                      <span>{item.duration}</span>
                    </div>
                  )}
                </div>

                {/* Card Info & Copy */}
                <div className="flex flex-col gap-2 pt-3 text-left flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      {item.serif && (
                        <span className="font-serif italic text-muted-foreground text-[length:var(--text-small)] block">
                          {item.serif}
                        </span>
                      )}
                      <h3 className="font-serif text-[length:var(--text-h3)] font-normal text-card-foreground leading-tight">
                        {item.title}
                      </h3>
                    </div>
                    <span className="font-heading font-extrabold uppercase tracking-[var(--heading-tracking)] text-[length:var(--text-h3)] text-foreground shrink-0">
                      {item.price}
                    </span>
                  </div>

                  <p className="text-[length:var(--text-small)] text-muted-foreground leading-snug line-clamp-2">
                    {item.description}
                  </p>

                  {/* Action Buttons */}
                  {onAddToCart && (
                    <div className="pt-2 mt-auto grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(item, false);
                        }}
                        className={cn(
                          "btn-secondary w-full text-center text-[length:var(--text-small)] py-1.5 px-2 flex items-center justify-center gap-1.5 cursor-pointer rounded-[var(--radius-button)] border border-border bg-card hover:bg-secondary text-card-foreground transition-all",
                          addedId === item.id ? "border-emerald-600 text-emerald-600" : ""
                        )}
                      >
                        {addedId === item.id ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Added
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5" />
                            Add Cart
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(item, true);
                        }}
                        className="btn-primary w-full text-center text-[length:var(--text-small)] py-1.5 px-2 flex items-center justify-center gap-1.5 cursor-pointer rounded-[var(--radius-button)] bg-primary text-primary-foreground hover:opacity-90 transition-all font-medium"
                      >
                        Book Now
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Navigation: Prev and Next buttons below with dot indicators */}
        <div className="flex items-center gap-[1.25rem] z-10 pt-2">
          <button
            type="button"
            onClick={() => goRef.current(-1)}
            aria-label="Previous service card"
            className="btn-secondary inline-flex h-10 cursor-pointer items-center justify-center gap-1 rounded-[var(--radius-button)] border border-border bg-card px-4 text-[length:var(--text-small)] font-medium text-foreground hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>{prevLabel}</span>
          </button>

          <div className="flex items-center gap-[0.375rem]">
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to ${item.title}`}
                aria-current={i === active ? true : undefined}
                onClick={() => goToRef.current(i)}
                className={cn(
                  "size-2.5 cursor-pointer rounded-full transition-all duration-300",
                  i === active ? "bg-primary w-6" : "bg-foreground/25 hover:bg-foreground/50"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goRef.current(1)}
            aria-label="Next service card"
            className="btn-secondary inline-flex h-10 cursor-pointer items-center justify-center gap-1 rounded-[var(--radius-button)] border border-border bg-card px-4 text-[length:var(--text-small)] font-medium text-foreground hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm"
          >
            <span>{nextLabel}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
