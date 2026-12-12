import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function AmbientBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const nodeCount = isMobile ? 28 : 54;
    const maxDist = isMobile ? 120 : 155;

    const pointer = { x: -9999, y: -9999, active: false };

    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (isMobile ? 0.55 : 0.7),
      vy: (Math.random() - 0.5) * (isMobile ? 0.55 : 0.7),
      radius: i % 3 === 0 ? 2.4 : 1.5,
      isOrange: i % 2 === 0,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e) => {
      const point = e.touches ? e.touches[0] : e;
      if (!point) return;
      pointer.x = point.clientX;
      pointer.y = point.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave, { passive: true });
    window.addEventListener('touchend', handlePointerLeave, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Subtle pointer interaction
        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 1) {
            n.x += (dx / dist) * 0.45;
            n.y += (dy / dist) * 0.45;
          }
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isOrange
          ? 'rgba(255, 107, 44, 0.85)'
          : 'rgba(255, 255, 255, 0.45)';
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.34;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle =
              n.isOrange || m.isOrange
                ? `rgba(255, 107, 44, ${alpha})`
                : `rgba(255, 255, 255, ${alpha * 0.55})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('touchend', handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle breathing dot grid */}
      <motion.div
        animate={{ opacity: [0.22, 0.38, 0.22] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="bg-grid-pattern absolute inset-0"
      />

      {/* Rich drifting orange auroras */}
      <motion.div
        animate={{
          x: ['-10%', '14%', '-10%'],
          y: ['-8%', '16%', '-8%'],
          scale: [0.95, 1.2, 0.95],
          opacity: [0.24, 0.42, 0.24],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-20 -top-20 h-[280px] w-[280px] rounded-full bg-[#FF6B2C]/35 blur-[85px] sm:h-[440px] sm:w-[440px] sm:blur-[115px]"
      />

      <motion.div
        animate={{
          x: ['10%', '-14%', '10%'],
          y: ['8%', '-16%', '8%'],
          scale: [1.08, 0.9, 1.08],
          opacity: [0.22, 0.38, 0.22],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 -right-20 h-[270px] w-[270px] rounded-full bg-[#FF6B2C]/30 blur-[85px] sm:h-[440px] sm:w-[440px] sm:blur-[120px]"
      />

      {/* Interactive 60fps Particle Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Dual crossing light sweeps */}
      <motion.div
        animate={{ y: ['-10vh', '110vh'] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF6B2C]/45 to-transparent"
      />
      <motion.div
        animate={{ x: ['-20vw', '120vw'] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-0 top-0 w-px bg-gradient-to-b from-transparent via-[#FF6B2C]/25 to-transparent"
      />
    </div>
  );
}
