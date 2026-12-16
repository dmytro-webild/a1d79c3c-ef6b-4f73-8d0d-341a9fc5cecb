import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(useGSAP);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type LogoMark = "circle" | "triangle" | "pills" | "diamond" | "ring";

export type LogoCardTestimonial = {
  logo?: ReactNode;
  logoSrc?: string;
  logoText?: string;
  mark?: LogoMark;
  quote: string;
  name: string;
  role?: string;
  serifWords?: string[];
};

type LogoCardTestimonialsProps = {
  items: LogoCardTestimonial[];
  autoplay?: number;
  ariaLabel?: string;
  className?: string;
};

const MARKS: LogoMark[] = ["circle", "triangle", "pills", "diamond", "ring"];
const VISIBLE = 3;

const Mark = ({ mark }: { mark: LogoMark }) => (
  <svg viewBox="0 0 24 24" aria-hidden className="h-[1.25em] w-[1.25em] shrink-0 text-primary" fill="currentColor">
    {mark === "circle" && <circle cx="12" cy="12" r="10" />}
    {mark === "triangle" && <path d="M12 3 22 20H2Z" />}
    {mark === "pills" && (
      <>
        <rect x="2" y="4" width="20" height="7" rx="3.5" />
        <rect x="2" y="13" width="13" height="7" rx="3.5" />
      </>
    )}
    {mark === "diamond" && <path d="M12 2 22 12 12 22 2 12Z" />}
    {mark === "ring" && <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="4" />}
  </svg>
);

const Logo = ({ item, index }: { item: LogoCardTestimonial; index: number }) => {
  if (item.logo) return <>{item.logo}</>;
  if (item.logoSrc) return <img src={item.logoSrc} alt={item.logoText ?? ""} draggable={false} className="h-full w-auto object-contain" />;
  return (
    <div className="flex h-full items-center gap-2">
      <Mark mark={item.mark ?? MARKS[index % MARKS.length]} />
      {item.logoText && (
        <span className="font-serif text-[length:var(--text-h3)] italic leading-none tracking-tight text-foreground">
          {item.logoText}
        </span>
      )}
    </div>
  );
};

const clean = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const RenderQuote = ({ quote, serifWords = [] }: { quote: string; serifWords?: string[] }) => {
  if (!serifWords.length) {
    return <>{quote}</>;
  }
  const marks = serifWords.map(clean);
  const words = quote.split(" ");
  return (
    <>
      {words.map((word, i) => {
        const isSerif = marks.includes(clean(word));
        return (
          <span
            key={i}
            className={isSerif ? "font-serif font-normal italic tracking-[-0.01em] text-foreground" : undefined}
          >
            {word}{i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </>
  );
};

const LogoCardTestimonials = ({ items, autoplay = 6, ariaLabel = "About Quotes", className }: LogoCardTestimonialsProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const goRef = useRef<(index: number) => void>(() => {});
  const count = items.length;

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || !count) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-item]", root);
      const shades = cards.map((el) => el.querySelector<HTMLElement>("[data-shade]"));
      const dots = gsap.utils.toArray<HTMLElement>("[data-dot]", root);
      const fills = gsap.utils.toArray<HTMLElement>("[data-fill]", root);
      const tilt = root.querySelector<HTMLElement>("[data-tilt]");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const HALF = 0.45;
      let active = 0;
      let tl: gsap.core.Timeline | null = null;
      let timer: gsap.core.Tween | null = null;
      let visible = true;
      let entered = reduce;

      const depthOf = (i: number) => (i - active + count) % count;
      const slot = (d: number) => ({
        y: `${1.25 * Math.min(d, VISIBLE - 1)}em`,
        scale: 1 - 0.05 * Math.min(d, VISIBLE - 1),
        x: 0,
        rotation: 0,
        opacity: d < VISIBLE ? 1 : 0,
        zIndex: count - d,
      });
      const shadeOf = (d: number) => ({ opacity: Math.min(d, VISIBLE - 1) * 0.1 });

      const sync = () => {
        if (!timer) return;
        if (visible) timer.resume();
        else timer.pause();
      };
      const startTimer = () => {
        timer?.kill();
        timer = null;
        gsap.set(fills, { scaleX: 0 });
        if (count < 2 || autoplay <= 0) return;
        timer = gsap.to(fills[active], { scaleX: 1, duration: autoplay, ease: "none", onComplete: () => goRef.current((active + 1) % count) });
        sync();
      };

      const place = (out = -1) => {
        tl?.kill();
        tl = gsap.timeline();
        cards.forEach((el, i) => {
          const d = depthOf(i);
          const { zIndex, ...rest } = slot(d);
          el.setAttribute("aria-hidden", d === 0 ? "false" : "true");
          const flying = Math.abs(Number(gsap.getProperty(el, "x"))) > 1;
          if ((i === out || (flying && d !== 0)) && !reduce) {
            const w = el.offsetWidth;
            const narrow = window.innerWidth < 768;
            const room = window.innerWidth - el.getBoundingClientRect().left + Number(gsap.getProperty(el, "x")) - w * (narrow ? 0.85 : 0.6);
            const x = Math.max(w * 0.35, Math.min(w * 1.12, room));
            tl!
              .set(el, { zIndex: count + 1 }, 0)
              .to(el, { x, rotation: 6, scale: narrow ? 0.9 : 1, duration: HALF, ease: "power2.out" }, 0)
              .call(() => {
                el.dataset.status = "inactive";
              }, [], HALF)
              .set(el, { zIndex }, HALF)
              .to(el, { ...rest, opacity: 1, duration: HALF, ease: "power3.inOut" }, HALF);
            if (d >= VISIBLE) tl!.to(el, { opacity: 0, duration: 0.25, ease: "power1.out" }, HALF * 2 - 0.15);
            if (shades[i]) tl!.to(shades[i], { ...shadeOf(d), duration: HALF, ease: "power2.inOut" }, HALF);
            return;
          }
          el.dataset.status = d === 0 ? "active" : "inactive";
          const dur = reduce ? 0 : 0.6;
          if (shades[i]) tl!.to(shades[i], { ...shadeOf(d), duration: dur, ease: "power3.out" }, 0);
          tl!.set(el, { zIndex }, 0).to(el, { ...rest, duration: dur, ease: "power3.out" }, 0);
        });
      };

      const goTo = (next: number) => {
        if (next === active || next < 0 || next >= count) return;
        const out = active;
        active = next;
        dots.forEach((dot, i) => {
          dot.toggleAttribute("data-active", i === active);
          if (i === active) dot.setAttribute("aria-current", "true");
          else dot.removeAttribute("aria-current");
        });
        place(out);
        startTimer();
      };
      goRef.current = goTo;

      cards.forEach((el, i) => {
        gsap.set(el, { ...slot(depthOf(i)), transformOrigin: "50% 100%" });
        if (shades[i]) gsap.set(shades[i], shadeOf(depthOf(i)));
      });
      if (!reduce && tilt) {
        gsap.set(tilt, { rotationX: 26, rotationY: -12, y: 110, z: -240, transformOrigin: "50% 100%" });
        gsap.set(root, { opacity: 0 });
      }
      const enter = () => {
        if (entered || !tilt) return;
        entered = true;
        gsap.to(root, { opacity: 1, duration: 0.8, ease: "power2.out" });
        gsap.to(tilt, { rotationX: 0, rotationY: 0, y: 0, z: 0, duration: 1.6, ease: "expo.out" });
      };

      let inView = true;
      const onVisibility = () => {
        visible = !document.hidden && inView;
        sync();
      };
      const io = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView) enter();
        onVisibility();
      });
      io.observe(root);
      document.addEventListener("visibilitychange", onVisibility);
      startTimer();

      return () => {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        goRef.current = () => {};
      };
    },
    { scope: rootRef, dependencies: [count, autoplay] },
  );

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className={cn("mx-auto flex w-full max-w-4xl flex-col items-start gap-10 [perspective:1600px]", className)}
    >
      <div data-tilt className="grid w-full">
        {items.map((item, i) => (
          <div
            key={i}
            data-item
            data-effect-copy
            data-status={i === 0 ? "active" : "inactive"}
            aria-hidden={i !== 0}
            className="relative col-start-1 row-start-1 flex min-w-0 flex-col items-start gap-6 overflow-hidden rounded-[var(--radius-card)] border border-border/70 bg-card p-6 md:p-10 text-card-foreground shadow-2xl transition-shadow duration-500 ease-out data-[status=active]:shadow-[0_1.5rem_3rem_-1.5rem_color-mix(in_srgb,var(--secondary-foreground)_45%,transparent)] [backface-visibility:hidden]"
          >
            <div className="h-8 max-w-full overflow-hidden">
              <div data-logo className="h-full flex items-center">
                <Logo item={item} index={i} />
              </div>
            </div>
            <p data-quote className="max-w-full text-[length:var(--text-h3)] font-normal leading-snug tracking-tight text-foreground text-balance [overflow-wrap:anywhere]">
              <RenderQuote quote={item.quote} serifWords={item.serifWords} />
            </p>
            <div data-meta className="flex min-w-0 max-w-full flex-col gap-0.5 mt-2">
              <p className="truncate font-mono text-[length:var(--text-small)] uppercase tracking-[var(--label-tracking)] font-medium text-foreground">
                {item.name}
              </p>
              {item.role && (
                <p className="truncate text-[length:var(--text-small)] text-muted-foreground">
                  {item.role}
                </p>
              )}
            </div>
            <div data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-background opacity-0" />
          </div>
        ))}
      </div>
      {count > 1 && (
        <div className="flex flex-wrap justify-center gap-2 self-center mt-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show quote ${i + 1}`}
              aria-current={i === 0 ? "true" : undefined}
              data-dot
              data-active={i === 0 || undefined}
              onClick={() => goRef.current(i)}
              className="group/dot cursor-pointer p-1.5 focus:outline-none"
            >
              <div className="relative h-2 w-2 overflow-hidden rounded-full bg-primary/20 transition-[width] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-data-[active]/dot:w-10">
                <div data-fill className="absolute inset-0 origin-left bg-primary" style={{ transform: "scaleX(0)" }} />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LogoCardTestimonials;
