'use client';

import { useEffect } from 'react';

const CanvasCursor = () => {
  useEffect(() => {
    const canvas = document.getElementById('canvas') as HTMLCanvasElement | null;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isRunning = true;
    let animationFrameId: number;

    const E = {
      friction: 0.5,
      trails: 20,
      size: 50,
      dampening: 0.25,
      tension: 0.98,
    };

    const pos = { x: 0, y: 0 };
    let lines: Line[] = [];

    class Oscillator {
      phase: number;
      offset: number;
      frequency: number;
      amplitude: number;

      constructor(opt: { phase?: number; offset?: number; frequency?: number; amplitude?: number } = {}) {
        this.phase = opt.phase || 0;
        this.offset = opt.offset || 0;
        this.frequency = opt.frequency || 0.001;
        this.amplitude = opt.amplitude || 1;
      }

      update() {
        this.phase += this.frequency;
        return this.offset + Math.sin(this.phase) * this.amplitude;
      }
    }

    class Node {
      x: number = 0;
      y: number = 0;
      vy: number = 0;
      vx: number = 0;
    }

    class Line {
      spring: number;
      friction: number;
      nodes: Node[];

      constructor(e: { spring: number }) {
        this.spring = e.spring + 0.1 * Math.random() - 0.02;
        this.friction = E.friction + 0.01 * Math.random() - 0.002;
        this.nodes = [];
        for (let t = 0; t < E.size; t++) {
          const n = new Node();
          n.x = pos.x;
          n.y = pos.y;
          this.nodes.push(n);
        }
      }

      update() {
        let e = this.spring;
        const t = this.nodes[0];
        t.vx += (pos.x - t.x) * e;
        t.vy += (pos.y - t.y) * e;

        for (let i = 0, a = this.nodes.length; i < a; i++) {
          const current = this.nodes[i];
          if (i > 0) {
            const prev = this.nodes[i - 1];
            current.vx += (prev.x - current.x) * e;
            current.vy += (prev.y - current.y) * e;
            current.vx += prev.vx * E.dampening;
            current.vy += prev.vy * E.dampening;
          }
          current.vx *= this.friction;
          current.vy *= this.friction;
          current.x += current.vx;
          current.y += current.vy;
          e *= E.tension;
        }
      }

      draw() {
        if (!ctx || this.nodes.length < 2) return;
        let n = this.nodes[0].x;
        let i = this.nodes[0].y;
        ctx.beginPath();
        ctx.moveTo(n, i);

        let a = 1;
        const o = this.nodes.length - 2;
        for (; a < o; a++) {
          const e = this.nodes[a];
          const t = this.nodes[a + 1];
          n = 0.5 * (e.x + t.x);
          i = 0.5 * (e.y + t.y);
          ctx.quadraticCurveTo(e.x, e.y, n, i);
        }
        const e = this.nodes[a];
        const t = this.nodes[a + 1];
        ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);
        ctx.stroke();
        ctx.closePath();
      }
    }

    const f = new Oscillator({
      phase: Math.random() * 2 * Math.PI,
      amplitude: 85,
      frequency: 0.0015,
      offset: 285,
    });

    const initLines = () => {
      lines = [];
      for (let i = 0; i < E.trails; i++) {
        lines.push(new Line({ spring: 0.4 + (i / E.trails) * 0.025 }));
      }
    };

    const render = () => {
      if (isRunning && ctx) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = `hsla(${Math.round(f.update())}, 55%, 55%, 0.25)`;
        ctx.lineWidth = 1.2;

        for (let i = 0; i < lines.length; i++) {
          lines[i].update();
          lines[i].draw();
        }

        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    const resizeCanvas = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    const updatePosition = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e && e.touches.length > 0) {
        pos.x = e.touches[0].clientX;
        pos.y = e.touches[0].clientY;
      } else if ('clientX' in e) {
        pos.x = e.clientX;
        pos.y = e.clientY;
      }
    };

    const onFirstMove = (e: MouseEvent | TouchEvent) => {
      updatePosition(e);
      initLines();
      document.removeEventListener('mousemove', onFirstMove);
      document.removeEventListener('touchstart', onFirstMove);
      document.addEventListener('mousemove', updatePosition, { passive: true });
      document.addEventListener('touchmove', updatePosition, { passive: true });
      render();
    };

    const handleFocus = () => {
      if (!isRunning) {
        isRunning = true;
        render();
      }
    };

    const handleBlur = () => {
      isRunning = true;
    };

    document.addEventListener('mousemove', onFirstMove, { passive: true });
    document.addEventListener('touchstart', onFirstMove, { passive: true });
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('orientationchange', resizeCanvas);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('blur', handleBlur);

    resizeCanvas();

    return () => {
      isRunning = false;
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      document.removeEventListener('mousemove', onFirstMove);
      document.removeEventListener('touchstart', onFirstMove);
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('touchmove', updatePosition);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('orientationchange', resizeCanvas);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  return (
    <canvas
      id="canvas"
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
};

export default CanvasCursor;
