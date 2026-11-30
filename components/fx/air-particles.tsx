'use client';

// Partículas de ar frio. Só desenha enquanto está visível na tela.
import { useEffect, useRef } from 'react';

export function AirParticles() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const context = canvas?.getContext('2d');
        if (!canvas || !context) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let width = 0;
        let height = 0;
        let frame = 0;
        let last = 0;
        const small = window.innerWidth < 700;
        const dots = Array.from({ length: small ? 16 : 55 }, () => ({
            x: Math.random(),
            y: Math.random(),
            size: 1 + Math.random() * 2.5,
            speed: 0.0004 + Math.random() * 0.0011,
            phase: Math.random() * Math.PI * 2,
        }));

        const resize = () => {
            const ratio = small ? 1 : Math.min(window.devicePixelRatio, 1.5);
            width = canvas.clientWidth;
            height = canvas.clientHeight;
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
        };

        const draw = (time: number) => {
            frame = requestAnimationFrame(draw);
            // Limita a ~30 quadros por segundo para poupar bateria.
            const elapsed = time - last;
            if (elapsed < 32) return;
            last = time;
            const step = Math.min(elapsed / 16, 3);
            context.clearRect(0, 0, width, height);
            for (const dot of dots) {
                dot.x = (dot.x + dot.speed * step) % 1;
                const y = dot.y * height + Math.sin(time / 900 + dot.phase) * 18;
                context.beginPath();
                context.arc(dot.x * width, y, dot.size, 0, Math.PI * 2);
                context.fillStyle = `rgba(190, 235, 255, ${0.75 * Math.sin(dot.x * Math.PI)})`;
                context.fill();
            }
        };

        const observer = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (entry.isIntersecting) frame = requestAnimationFrame(draw);
        });

        resize();
        observer.observe(canvas);
        window.addEventListener('resize', resize);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener('resize', resize);
        };
    }, []);

    return <canvas ref={ref} className="fx-particles" aria-hidden="true" />;
}
