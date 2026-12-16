import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import LogoCardTestimonials, { type LogoCardTestimonial } from "@/components/showcase/LogoCardTestimonials";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutTwoVoiceStatementProps = {
  monogram?: string;
  label?: string;
  text?: string;
  serifWords?: string[];
  items?: LogoCardTestimonial[];
  ariaLabel?: string;
  className?: string;
};

const AboutTwoVoiceStatement = ({
  monogram = "PB",
  label = "Our Philosophy",
  text = "At Pearls Beauty Studio, we believe beauty lies in the finer details. Effortless lashes, timeless elegance, and a touch of luxury.",
  serifWords = ["details", "elegance", "luxury"],
  items,
  ariaLabel,
  className,
}: AboutTwoVoiceStatementProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const defaultItems: LogoCardTestimonial[] = [
    {
      logoText: monogram,
      quote: text,
      name: label,
      role: "Pearls Beauty Studio",
      serifWords: serifWords,
    },
    {
      logoText: monogram,
      quote: "For others, lash extension is a routine — for us, eyelash styling is fine art.",
      name: "Artisanal Lash Styling",
      role: "Pearls Beauty Studio",
      serifWords: ["routine", "styling", "art"],
    },
    {
      logoText: monogram,
      quote: "Certified professional lash extension courses and masterclasses.",
      name: "Academy Certification",
      role: "Pearls Beauty Studio",
      serifWords: ["courses", "masterclasses"],
    },
  ];

  const cardItems = items ?? defaultItems;

  return (
    <section aria-label={ariaLabel ?? label ?? "About"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {label && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease }}
            className="mb-8 text-[length:var(--text-label)] font-mono font-medium uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground"
          >
            {label}
          </motion.p>
        )}

        <LogoCardTestimonials items={cardItems} ariaLabel={label ?? "About Statements"} />
      </div>
    </section>
  );
};

export default AboutTwoVoiceStatement;
