"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK, REDUCED } from "@/lib/gsap";

// Wrap any block to have its direct children fade + slide up when they enter
// the viewport. Reduced-motion visitors get a plain fade.
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const items = root.current!.children;
      const trigger = { trigger: root.current, start: "top 80%" };
      mm.add(MOTION_OK, () => {
        gsap.from(items, { opacity: 0, y: 48, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: trigger });
      });
      mm.add(REDUCED, () => {
        gsap.from(items, { opacity: 0, duration: 0.6, scrollTrigger: trigger });
      });
    },
    { scope: root },
  );
  return <div ref={root} className={className}>{children}</div>;
}
