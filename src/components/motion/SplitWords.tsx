import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = { text: string; className?: string; delay?: number; as?: "h1" | "h2" | "p" };

/** Reveals a line word by word, each word sliding up from behind a mask. */
export function SplitWords({ text, className, delay = 0, as = "h2" }: Props) {
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag
      className={cn("text-balance", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: 0.05, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-top">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
