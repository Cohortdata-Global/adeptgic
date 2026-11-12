import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";

type Props = { text: string; href: string; size?: number };

/** A circular label that slowly rotates around an arrow. */
export function RotatingBadge({ text, href, size = 112 }: Props) {
  const reduced = useReducedMotion();
  const id = "badge-circle";
  return (
    <a href={href} aria-label="Scroll to our offerings" className="group relative grid place-items-center" style={{ width: size, height: size }}>
      <motion.svg
        viewBox="0 0 100 100"
        aria-hidden
        className="absolute inset-0 h-full w-full"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" fill="none" />
        </defs>
        <text fill="#a1a1aa" fontSize="8.4" letterSpacing="2.6" className="font-mono uppercase">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </motion.svg>
      <span className="grid size-11 place-items-center rounded-full bg-brand text-black transition-transform duration-500 group-hover:scale-110">
        <ArrowDown className="size-4" />
      </span>
    </a>
  );
}
