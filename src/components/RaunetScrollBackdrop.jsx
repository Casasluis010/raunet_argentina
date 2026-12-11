import { useEffect, useRef } from "react";

export default function RaunetScrollBackdrop() {
  const ballRef = useRef(null);
  const netRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = null;
    let currentY = 0;
    let targetY = 0;
    let lastScrollY = window.scrollY;
    let velocity = 0;

    const onScroll = () => {
      const y = window.scrollY;
      velocity = y - lastScrollY;
      lastScrollY = y;
      targetY = y;
    };

    const tick = () => {
      // Interpolación suave para que el rebote se sienta orgánico
      currentY += (targetY - currentY) * 0.08;
      // Amortiguación de velocidad para el efecto elástico al frenar/cambiar sentido
      velocity *= 0.88;

      const bounceOffset = Math.sin(currentY * 0.012) * 38;
      const horizontalArc = Math.cos(currentY * 0.004) * 45;
      const spin = currentY * 0.18;
      const squash = Math.min(Math.abs(velocity) * 0.003, 0.14);

      if (ballRef.current) {
        const scaleX = 1 + squash * 0.6;
        const scaleY = 1 - squash * 0.6;
        ballRef.current.style.transform = `translate3d(${horizontalArc}px, ${
          currentY * 0.22 + bounceOffset
        }px, 0) rotate(${spin}deg) scale(${scaleX}, ${scaleY})`;
      }

      if (netRef.current) {
        const pulse = 1 + Math.sin(currentY * 0.006) * 0.04;
        netRef.current.style.transform = `translate3d(0, ${
          currentY * -0.08
        }px, 0) rotate(${-currentY * 0.05}deg) scale(${pulse})`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${
          -horizontalArc * 0.5
        }px, ${currentY * 0.14}px, 0) rotate(${currentY * 0.09}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Red circular 360° estilizada (arriba derecha) */}
      <div
        ref={netRef}
        className="will-change-transform absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full border border-raunet-sky/20 dark:border-raunet-sky-light/15 flex items-center justify-center"
      >
        <div className="w-[78%] h-[78%] rounded-full border border-dashed border-raunet-sky/25 dark:border-raunet-sky-light/20" />
        <div className="w-[52%] h-[52%] rounded-full border border-raunet-sky/15 dark:border-raunet-sky-light/10" />
      </div>

      {/* Pelota amarilla que rebota y gira con el scroll */}
      <div
        ref={ballRef}
        className="will-change-transform absolute top-36 left-[12%] w-12 h-12 rounded-full bg-raunet-accent/25 dark:bg-raunet-accent/20 border border-raunet-accent/40 shadow-sm flex items-center justify-center"
      >
        {/* Costura curva sutil estilo pelota de roundnet */}
        <span className="w-8 h-8 rounded-full border-t-2 border-r-2 border-raunet-accent/50 -rotate-12" />
      </div>

      {/* Aro secundario en zona media/baja */}
      <div
        ref={ringRef}
        className="will-change-transform absolute bottom-24 right-[14%] w-44 h-44 rounded-full border-4 border-dotted border-raunet-accent/15 dark:border-raunet-accent/10"
      />
    </div>
  );
}