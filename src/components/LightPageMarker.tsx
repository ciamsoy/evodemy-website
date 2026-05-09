"use client";

import { useEffect } from "react";

export default function LightPageMarker() {
  useEffect(() => {
    document.body.dataset.heroTheme = "light";
    return () => {
      delete document.body.dataset.heroTheme;
    };
  }, []);

  return null;
}
