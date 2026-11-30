"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Semua animasi framer-motion ikut setelan "Reduce motion" di OS pengunjung.
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
