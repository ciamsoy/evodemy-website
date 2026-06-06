"use client";

import { useState, useEffect, useCallback } from "react";

interface TypewriterTextProps {
  sentences: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export default function TypewriterText({
  sentences,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseDuration = 2000,
}: TypewriterTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState(sentences[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentSentence = sentences[currentIndex];

    if (!isDeleting) {
      // Done typing — pause then start deleting
      if (displayText.length === currentSentence.length) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
        return;
      }
      setDisplayText(currentSentence.slice(0, displayText.length + 1));
    } else {
      // Done deleting — move to next sentence
      if (displayText.length === 0) {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % sentences.length);
        return;
      }
      setDisplayText(currentSentence.slice(0, displayText.length - 1));
    }
  }, [currentIndex, displayText, isDeleting, sentences, pauseDuration]);

  useEffect(() => {
    const speed = isDeleting ? deletingSpeed : typingSpeed;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting, deletingSpeed, typingSpeed]);

  return (
    <span>
      {displayText}
      <span
        className="inline-block w-[3px] h-[1em] bg-current ml-1 align-middle"
        style={{ animation: "blink 1s step-end infinite" }}
      />
    </span>
  );
}
