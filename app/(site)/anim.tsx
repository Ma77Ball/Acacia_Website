"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { RoughNotation } from "react-rough-notation";

type AnnotationType =
  | "underline"
  | "box"
  | "circle"
  | "highlight"
  | "strike-through"
  | "crossed-off"
  | "bracket";

/** Fade + slide up as the block scrolls into view. */
export function Reveal({
  children,
  y = 24,
  delay = 0,
}: {
  children: ReactNode;
  y?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      animate={reduce ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Hand-drawn (rough.js) annotation that draws itself in on view. */
export function Annotate({
  children,
  color = "#7c8c6e",
  type = "underline",
  strokeWidth = 2.5,
}: {
  children: ReactNode;
  color?: string;
  type?: AnnotationType;
  strokeWidth?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });
  // Wait for the webfont so rough-notation measures final text width.
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    let alive = true;
    const done = () => alive && setFontsReady(true);
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) fonts.ready.then(done).catch(done);
    else done();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <span ref={ref} style={{ display: "inline" }}>
      <RoughNotation
        type={type}
        show={inView && fontsReady}
        color={color}
        strokeWidth={strokeWidth}
        animationDuration={800}
        padding={2}
        iterations={2}
        multiline
      >
        {children}
      </RoughNotation>
    </span>
  );
}
