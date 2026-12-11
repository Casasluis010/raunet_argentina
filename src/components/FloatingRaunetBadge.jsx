import { useEffect, useRef } from "react";

export default function FloatingRaunetBadge({ logoSrc = "/logo_raunet.jpeg" }) {
  const badgeRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = null;
    let lastY = window.scrollY;
    let tilt = 0;
    let targetTilt = 0;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      targetTilt = Math.max(-14, Math.min(14, delta * 0.65));
    };

    const animate = () => {
      targetTilt *= 0.86;
      tilt += (targetTilt - tilt) * 0.16;
      const bob = Math.sin(window.scrollY * 0.015) * 6;

      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(0, ${bob}px, 0) rotate(${tilt}deg)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <a
      href="#inicio"
      title="Raunet Argentina — Volver al inicio"
      aria-label="Escudo Raunet Argentina"
      className="fixed top-20 right-4 sm:right-6 z-40 group"
    >
      <div
        ref={badgeRef}
        className="will-change-transform w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white dark:bg-raunet-card p-1 shadow-lg shadow-slate-900/10 dark:shadow-black/40 border-2 border-raunet-sky/60 group-hover:border-raunet-accent group-hover:scale-105 transition-colors duration-200 overflow-hidden"
      >
        <img
          src={logoSrc}
          alt="Logo Raunet Argentina"
          className="w-full h-full object-contain rounded-xl"
        />
      </div>
    </a>
  );
}