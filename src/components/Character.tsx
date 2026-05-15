"use client";

import FloatingIcons from "./FloatingIcons";

/**
 * Composable Evodemy character component.
 *
 * Usage:
 *   <Character pose="coffee" />
 *   <Character pose="standing" showIcons />
 *   <Character pose="coffee" showIcons className="w-52" />
 *
 * Poses are extracted from the original character sheet (epramono.ai).
 * Each pose is a separate SVG file in /public/images/.
 *
 * To add a new pose:
 *   1. Extract it from epramono.ai using Inkscape + Python pruning
 *   2. Save as /public/images/character-{poseName}.svg
 *   3. Add the pose name to the `poses` map below
 */

const poses = {
  coffee: {
    src: "/images/character-coffee.svg",
    alt: "Evodemy character holding coffee",
  },
  standing: {
    src: "/images/character-standing.svg",
    alt: "Evodemy character standing",
  },
} as const;

export type CharacterPose = keyof typeof poses;

interface CharacterProps {
  /** Which character pose to render */
  pose: CharacterPose;
  /** Show floating marketing icons behind the character */
  showIcons?: boolean;
  /** Additional CSS classes for the outer container */
  className?: string;
  /** Color for the floating icons (uses currentColor). Default: text-purple/20 */
  iconColor?: string;
}

export default function Character({
  pose,
  showIcons = false,
  className = "",
  iconColor = "text-purple/20",
}: CharacterProps) {
  const { src, alt } = poses[pose];

  return (
    <div className={`relative ${className}`}>
      {showIcons && (
        <FloatingIcons className={iconColor} />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="relative z-10 w-full h-auto"
      />
    </div>
  );
}
