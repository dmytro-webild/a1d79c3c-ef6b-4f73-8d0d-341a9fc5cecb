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

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.slow, delay: 0.1, ease: kit.ease }}
          className="flex max-w-4xl flex-col items-center gap-6"
        >
          {monogram && (
            <span className="font-serif text-[length:var(--text-h2)] italic text-primary/80">
              {monogram}
            </span>
          )}

          <h2 className="text-[length:var(--text-h2)] md:text-[clamp(2.25rem,3.8vw,3.25rem)] font-normal leading-[1.3] tracking-tight text-foreground text-balance">
            <RenderQuote quote={text} serifWords={serifWords} />
          </h2>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutTwoVoiceStatement;
