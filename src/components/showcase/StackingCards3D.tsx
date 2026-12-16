import { useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import Media from "@/components/kit/Media";
import "./stackingCards3d.css";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Tone = "card" | "secondary" | "muted" | "tint" | "deep";

export type StackItem = {
  serif?: string;
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  href?: string;
  linkText?: string;
  tone?: Tone;
};

export type Action = { text: string; href: string };

export type StackingCards3DProps = {
  items: StackItem[];
  label?: string;
  serifTitle?: string;
  heavyTitle?: string;
  title?: string;
  primaryButton?: Action;
  secondaryButton?: Action;
  layout?: "split" | "media";
  ariaLabel?: string;
  className?: string;
};

const TONES: Record<Tone, string> = {
  card: "bg-card text-card-foreground border border-border/60 shadow-[0_1rem_2.5rem_-1rem_color-mix(in_srgb,var(--secondary-foreground)_20%,transparent)]",
  secondary: "bg-secondary text-secondary-foreground border border-white/10 shadow-2xl",
  muted: "bg-muted text-foreground border border-border/60 shadow-lg",
  tint: "bg-[color-mix(in_srgb,var(--accent)_22%,var(--card))] text-card-foreground border border-border/60 shadow-lg",
  deep: "bg-deep text-deep-foreground border border-white/10 shadow-2xl",
};

const CYCLE: Tone[] = ["tint", "secondary", "card", "deep"];

const pad = (n: number) => String(n).padStart(2, "0");

type CardProps = {
  item: StackItem;
  index: number;
  total: number;
  layout: "split" | "media";
  progress: MotionValue<number>;
  scrubbed: boolean;
};

const Card = ({ item, index, total, layout, progress, scrubbed }: CardProps) => {
  const last = index === total - 1;
  const span = Math.max(total - 1, 1);
  const t = useTransform(progress, [index / span, (index + 0.9) / span], [0, 1], { clamp: true });
  const transform = useTransform(t, (v) => `perspective(60em) rotateX(${25 * v}deg) scale(${1 - 0.15 * v})`);
  const filter = useTransform(t, (v) => `brightness(${1 - 0.55 * v})`);
  const counter = `${pad(index + 1)} / ${pad(total)}`;

  return (
    <motion.div
      data-stack-away={last ? undefined : ""}
      style={
        {
          "--stack-i": index + 1,
          gridRowStart: index + 1,
          gridRowEnd: -1,
          gridColumnStart: 1,
          ...(scrubbed && !last ? { transform, filter } : {}),
        } as CSSProperties
      }
      className={cn(
        "sticky top-[var(--stack-top)] h-[calc(var(--stack-row)-2*var(--stack-top))] origin-bottom overflow-hidden rounded-[var(--radius-card)] will-change-transform md:rounded-[calc(var(--radius-card)+0.5rem)]",
        TONES[item.tone ?? CYCLE[index % CYCLE.length]],
      )}
    >
      {layout === "split" ? (
        <div className="flex h-full flex-col justify-between gap-[1.25rem] p-[1.5rem] md:grid md:grid-cols-[2fr_3fr] md:gap-[2.5rem] md:p-[2.5rem] lg:p-[3rem]">
          <div className="flex flex-col justify-between gap-[1.25rem]">
            <div className="flex flex-col gap-[1rem]">
              <p className="font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] opacity-60">
                {counter}
              </p>
              <div className="flex flex-col gap-[0.75rem]">
                {item.serif || item.title ? (
                  <JetexTitle
                    as="h3"
                    serif={item.serif}
                    heavy={item.title}
                    serifFirst
                    className="text-[length:var(--text-h3)] leading-[1.02]"
                  />
                ) : (
                  <h3 className="font-serif text-[length:var(--text-h3)] leading-[1.02]">
                    {item.title}
                  </h3>
                )}
                {item.description && (
                  <p className="max-w-[26em] text-pretty text-[length:var(--text-body)] leading-[1.5] opacity-80">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
            {item.href && (
              <div className="mt-2">
                <a
                  href={item.href}
                  className="btn-link inline-flex items-center gap-2 group text-[length:var(--text-body)] font-medium"
                >
                  <span>{item.linkText ?? "Explore"}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 12"
                    className="size-3.5 fill-none stroke-current stroke-[1.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <path d="M3 9 9 3M4 3h5v5" />
                  </svg>
                </a>
              </div>
            )}
          </div>
          <div className="relative min-h-[200px] flex-1 overflow-hidden rounded-[var(--radius-image)] md:h-full">
            <Media
              src={item.imageSrc}
              alt={item.imageAlt ?? item.title}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      ) : (
        <div className="relative h-full">
          <Media
            src={item.imageSrc}
            alt={item.imageAlt ?? item.title}
            loading={index < 2 ? "eager" : "lazy"}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/70" />
          <div className="relative flex h-full flex-col justify-between p-[1.5rem] text-white md:p-[2.5rem] lg:p-[3rem]">
            <div className="flex items-start justify-between gap-[1.5rem]">
              <div>
                {item.serif ? (
                  <JetexTitle
                    as="h3"
                    serif={item.serif}
                    heavy={item.title}
                    serifFirst
                    className="text-[length:var(--text-h3)] text-white"
                  />
                ) : (
                  <h3 className="font-serif text-[length:var(--text-h3)] text-white">{item.title}</h3>
                )}
                {item.description && (
                  <p className="mt-3 max-w-[28em] text-pretty text-[length:var(--text-body)] text-white/80">
                    {item.description}
                  </p>
                )}
              </div>
              <p className="font-mono text-xs rounded-full bg-black/30 px-[0.75rem] py-[0.35rem] text-white/90 backdrop-blur-md">
                {counter}
              </p>
            </div>
            {item.href && (
              <div>
                <a href={item.href} className="btn-secondary inline-flex items-center gap-2">
                  <span>{item.linkText ?? "Explore"}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

const StackingCards3D = ({
  items,
  label = "Services & Training",
  serifTitle,
  heavyTitle,
  title,
  primaryButton,
  secondaryButton,
  layout = "split",
  ariaLabel,
  className,
}: StackingCards3DProps) => {
  const stackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [native] = useState(() => typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()"));
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start 0.1", "end 0.9"] });
  const scrubbed = !native && !reduce;
  const hasHeader = label || title || serifTitle || heavyTitle || primaryButton || secondaryButton;

  return (
    <section
      aria-label={ariaLabel ?? title ?? heavyTitle ?? "Services"}
      className={cn("stacking-cards-3d relative w-full py-[var(--section-space)] text-foreground", className)}
    >
      {hasHeader && (
        <div className="mx-auto mb-[clamp(2rem,4vw,3.5rem)] flex w-[var(--container)] flex-col gap-[1.25rem] md:flex-row md:items-end md:justify-between md:gap-[3rem]">
          <div className="flex flex-col gap-2">
            {label && (
              <p className="text-[length:var(--text-label)] font-mono font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                {label}
              </p>
            )}
            {serifTitle || heavyTitle ? (
              <JetexTitle
                as="h2"
                serif={serifTitle}
                heavy={heavyTitle}
                serifFirst
                className="text-[length:var(--text-display)]"
              />
            ) : (
              title && <h2 className="font-serif text-[length:var(--text-display)]">{title}</h2>
            )}
          </div>
          {(primaryButton || secondaryButton) && (
            <div className="flex flex-wrap gap-[0.75rem]">
              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary">
                  {primaryButton.text}
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary">
                  {secondaryButton.text}
                </a>
              )}
            </div>
          )}
        </div>
      )}
      <div
        ref={stackRef}
        style={
          {
            "--stack-row": "100svh",
            "--stack-top": "10svh",
            gridTemplateRows: `repeat(${Math.max(items.length - 1, 0)}, var(--stack-row)) calc(var(--stack-row) - 2 * var(--stack-top))`,
          } as CSSProperties
        }
        className="mx-auto grid w-[var(--container)] [view-timeline-name:--stacking-cards-3d]"
      >
        {items.map((item, index) => (
          <Card
            key={index}
            item={item}
            index={index}
            total={items.length}
            layout={layout}
            progress={scrollYProgress}
            scrubbed={scrubbed}
          />
        ))}
      </div>
    </section>
  );
};

export default StackingCards3D;
