'use client';

/**
 * Lightweight motion primitives.
 * - LazyMotion + `m` keeps the animation bundle small (~15kb instead of ~34kb).
 * - Only opacity/transform are animated (GPU-composited, no layout thrash).
 * - Each element animates once when it enters the viewport, then stops.
 * - MotionConfig reducedMotion="user" disables movement for users who ask for it.
 */
import { LazyMotion, MotionConfig, domAnimation, m, type Variants } from 'motion/react';
import type { ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'li' | 'section' | 'article' | 'span';
};

export function Reveal({ children, className, delay = 0, y = 18, as = 'div' }: RevealProps) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export function Stagger({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'ul' | 'ol' }) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      variants={groupVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      {children}
    </Comp>
  );
}

const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
};

export function StaggerItem({
  children,
  className,
  as = 'div',
  fade = false,
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li';
  /** Opacity only — for tiles that must not move (e.g. hairline grids). */
  fade?: boolean;
}) {
  const Comp = m[as];
  return (
    <Comp className={className} variants={fade ? fadeVariants : itemVariants}>
      {children}
    </Comp>
  );
}
