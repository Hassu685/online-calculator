'use client';

import { LazyMotion, MotionConfig } from 'framer-motion';

const loadFeatures = () => import('./motionFeatures').then((module) => module.default);

/**
 * Loads Framer Motion's features asynchronously and respects the visitor's
 * "reduce motion" setting for every Framer Motion animation.
 */
export default function Providers({ children }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
