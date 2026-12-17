"use client";

// One place to load GSAP + ScrollTrigger so every component shares them.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Media queries used by gsap.matchMedia(): full scroll choreography for most
// visitors, simple fades for people who've asked their OS for less motion.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";

export { gsap, ScrollTrigger, useGSAP };
