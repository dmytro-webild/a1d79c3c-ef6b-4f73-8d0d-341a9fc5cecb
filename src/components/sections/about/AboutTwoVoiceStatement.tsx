import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutTwoVoiceStatementProps = {
  monogram?: string;
  label?: string;
  text?: string;
  serifWords?: string[];
  ariaLabel?: string;
  className?: string;
};

const clean = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const AboutTwoVoiceStatement = ({
  monogram = "PB",
  label = "Our Philosophy",
  text = "At Pearls Beauty Studio, we believe beauty lies in the finer details. Effortless lashes, timeless elegance, and a touch of luxury.",
  serifWords = ["details", "elegance", "luxury"],
  ariaLabel,
  className,
}: AboutTwoVoiceStatementProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const marks = serifWords.map(clean);

  return (
    <section aria-label={ariaLabel ?? label ?? "About"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {monogram && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease }}
            className="mb-[clamp(1rem,2vw,1.5rem)] font-serif text-[length:var(--text-h3)] italic leading-none opacity-80"
          >
            {monogram}
          </motion.p>
        )}
        {label && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, delay: 0.1, ease: kit.ease }}
            className="mb-[clamp(1.5rem,3vw,2.5rem)] text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground"
          >
            {label}
          </motion.p>
        )}
        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.slow, delay: 0.2, ease: kit.ease }}
          aria-label={text}
          className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-[0.28em] gap-y-[0.18em] text-[length:var(--text-display)] leading-[1.15] text-center"
        >
          {text.split(" ").map((word, i) => {
            const serif = marks.includes(clean(word));
            return (
              <span
                key={i}
                className={serif ? "font-serif font-normal italic tracking-[-0.01em] text-foreground opacity-90" : undefined}
              >
                {word}
              </span>
            );
          })}
        </motion.h2>
      </div>
    </section>
  );
};

export default AboutTwoVoiceStatement;
