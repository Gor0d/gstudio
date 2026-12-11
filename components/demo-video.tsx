"use client";

import { useEffect, useRef, useState } from "react";

/** Vídeo de demonstração: só carrega e toca quando entra na tela; respeita a redução de movimento. */
export function DemoVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    if (query.matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (video.preload !== "auto") { video.preload = "auto"; video.load(); }
        video.play().catch(() => { /* Autoplay bloqueado: os controles continuam disponíveis. */ });
      } else video.pause();
    }, { threshold: 0.35 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return <video ref={ref} className="demo-video" src={src} poster={poster} muted loop playsInline preload="none" controls={reduced} aria-label={label} />;
}
