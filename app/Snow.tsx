'use client';

import { useEffect, useRef } from 'react';
import { WINTER } from '@/lib/season';

// Snow falling in a painted scene (winter only, lib/season.ts). It lies over the picture and under the words, draws only
// while the scene is on the screen, and never under reduced motion.

type Flake = { x: number; y: number; r: number; fall: number; sway: number; at: number; o: number };

export default function Snow({ className = '' }: { className?: string }) {
    return WINTER ? <Falling className={className} /> : null;
}

function Falling({ className }: { className: string }) {
    const ref = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const canvas = ref.current, ctx = canvas?.getContext('2d');
        if (!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let w = 0, h = 0, frame = 0, last = 0, seen = false;
        let flakes: Flake[] = [];
        const size = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            w = canvas.clientWidth; h = canvas.clientHeight;
            canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.fillStyle = '#eaf3ff';
            const count = Math.min(120, Math.round((w * h) / 11000));
            flakes = Array.from({ length: count }, () => {
                const near = Math.random() ** 2.2; // most are far away: small, slow and faint
                return { x: Math.random() * w, y: Math.random() * h, r: 0.7 + near * 2.1, fall: 14 + near * 34, sway: 5 + near * 12, at: Math.random() * 6.3, o: 0.3 + near * 0.5 };
            });
        };
        const draw = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.05);
            last = now;
            ctx.clearRect(0, 0, w, h);
            for (const f of flakes) {
                f.y += f.fall * dt; f.at += dt * 0.7;
                if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
                ctx.globalAlpha = f.o;
                ctx.beginPath(); ctx.arc(f.x + Math.sin(f.at) * f.sway, f.y, f.r, 0, 6.284); ctx.fill();
            }
            frame = requestAnimationFrame(draw);
        };
        const run = () => {
            cancelAnimationFrame(frame);
            if (seen) { last = performance.now(); frame = requestAnimationFrame(draw); }
        };
        const resized = new ResizeObserver(size), shown = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
        resized.observe(canvas); shown.observe(canvas);
        return () => { cancelAnimationFrame(frame); resized.disconnect(); shown.disconnect(); };
    }, []);
    return <canvas ref={ref} className={`snow ${className}`} aria-hidden="true" />;
}
