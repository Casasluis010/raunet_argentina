import { useEffect } from "react";

export function useAnimatedFavicon(src = "/logo_raunet.jpeg") {
  useEffect(() => {
    const link =
      document.querySelector("link[rel='icon']") ||
      document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);

    const img = new Image();
    img.src = src;

    const canvas = document.createElement("canvas");
    const size = 64;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    let step = 0;
    let timer = null;

    img.onload = () => {
      timer = setInterval(() => {
        if (!ctx) return;
        ctx.clearRect(0, 0, size, size);

        const angle = Math.sin(step * 0.9) * 0.14;
        const scale = 1 + Math.cos(step * 0.9) * 0.04;

        ctx.save();
        ctx.translate(size / 2, size / 2);
        ctx.rotate(angle);
        ctx.scale(scale, scale);
        ctx.beginPath();
        ctx.arc(0, 0, size / 2 - 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(img, -size / 2, -size / 2, size, size);
        ctx.restore();

        ctx.beginPath();
        ctx.arc(size - 10, 10, 6, 0, Math.PI * 2);
        ctx.fillStyle = step % 2 === 0 ? "#EAB308" : "#0EA5E9";
        ctx.fill();

        link.href = canvas.toDataURL("image/png");
        step++;
      }, 650);
    };

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [src]);
}