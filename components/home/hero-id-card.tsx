"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore, type ComponentProps } from "react";

/**
 * three.js, r3f and Rapier stay out of the server render and load in their own chunk —
 * and only on viewports that actually show the badge.
 */
const IdCard = dynamic(() => import("@/components/ui/id-card"), { ssr: false });

/** Tailwind's `lg` breakpoint — below it the hero shows the static PortraitCard instead. */
const DESKTOP_QUERY = "(min-width: 64rem)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(DESKTOP_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;

/** The hero's hanging lanyard badge, mounted on `lg+` only so phones never boot WebGL + physics. */
export function HeroIdCard(props: ComponentProps<typeof IdCard>) {
  const desktop = useSyncExternalStore(subscribe, isDesktop, () => false);

  return desktop ? <IdCard {...props} /> : null;
}

export default HeroIdCard;
