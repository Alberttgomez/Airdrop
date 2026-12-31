import { useEffect, useRef } from 'react';

interface DottedGlobeProps {
  size?: number;
  className?: string;
}

export function DottedGlobe({ size = 640, className = '' }: DottedGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.39;

    // Generate Fibonacci sphere points for even dotted globe coverage
    const points: { lat: number; lon: number; isCyan: boolean; isHot: boolean }[] = [];
    const total = 950;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const lat = Math.asin(y);
      const lon = goldenAngle * i;
      // Pseudo-continent masking for organic cluster feel
      const mask =
        Math.sin(lat * 3.1 + 0.5) * Math.cos(lon * 2.2) +
        Math.cos(lat * 5.0 - lon * 1.4) * 0.55;
      if (mask > -0.18) {
        points.push({
          lat,
          lon,
          isCyan: i % 9 === 0,
          isHot: i % 41 === 0,
        });
      }
    }

    let angle = 0.4;
    let animId = 0;

    const render = () => {
      ctx.clearRect(0, 0, size, size);

      // Subtle outer atmospheric ring
      const grad = ctx.createRadialGradient(cx, cy, radius * 0.3, cx, cy, radius * 1.15);
      grad.addColorStop(0, 'rgba(211, 243, 114, 0.08)');
      grad.addColorStop(0.7, 'rgba(147, 196, 206, 0.03)');
      grad.addColorStop(1, 'rgba(11, 12, 11, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Subtle orbital arcs
      ctx.strokeStyle = 'rgba(211, 243, 114, 0.14)';
      ctx.lineWidth = 1;
      for (let a = 0; a < 3; a++) {
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          radius * (1.02 + a * 0.04),
          radius * (0.36 + a * 0.12),
          0.35 + a * 0.45,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      // Project 3D sphere points
      const tilt = 0.28;
      const cosTilt = Math.cos(tilt);
      const sinTilt = Math.sin(tilt);

      for (const pt of points) {
        const lon = pt.lon + angle;
        const cosLat = Math.cos(pt.lat);
        const x0 = radius * cosLat * Math.cos(lon);
        const y0 = radius * Math.sin(pt.lat);
        const z0 = radius * cosLat * Math.sin(lon);

        // Tilt around X axis
        const y1 = y0 * cosTilt - z0 * sinTilt;
        const z1 = y0 * sinTilt + z0 * cosTilt;

        if (z1 < -radius * 0.12) continue;

        const depth = (z1 + radius) / (2 * radius);
        const px = cx + x0;
        const py = cy - y1;

        const alpha = Math.max(0.08, Math.min(0.95, depth * 0.95));
        const dotSize = pt.isHot ? 2.4 : 1.15 + depth * 0.85;

        ctx.beginPath();
        ctx.arc(px, py, dotSize, 0, Math.PI * 2);
        if (pt.isCyan) {
          ctx.fillStyle = `rgba(147, 196, 206, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(211, 243, 114, ${alpha})`;
        }
        ctx.fill();

        if (pt.isHot && depth > 0.55) {
          ctx.beginPath();
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(211, 243, 114, ${alpha * 0.2})`;
          ctx.fill();
        }
      }

      angle += 0.0022;
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [size]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
