'use client';

// Contadores animados. Os números são ilustrativos.
import { useEffect, useRef, useState } from 'react';

const stats = [
    { value: 1200, prefix: '+', suffix: '', label: 'aparelhos atendidos' },
    { value: 8, prefix: '', suffix: ' anos', label: 'de experiência' },
    { value: 24, prefix: '', suffix: 'h', label: 'para retornar o contato' },
    { value: 90, prefix: '', suffix: ' dias', label: 'de garantia no serviço' },
];

function Ticker({ value }: { value: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const [current, setCurrent] = useState(value);

    useEffect(() => {
        const element = ref.current;
        if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let frame = 0;
        setCurrent(0);

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            const start = performance.now();
            const step = (now: number) => {
                const progress = Math.min((now - start) / 1600, 1);
                setCurrent(Math.round(value * (1 - (1 - progress) ** 3)));
                if (progress < 1) frame = requestAnimationFrame(step);
            };
            frame = requestAnimationFrame(step);
        });
        observer.observe(element);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [value]);

    return <span ref={ref}>{current.toLocaleString('pt-BR')}</span>;
}

export function Stats() {
    return (
        <section className="fx-section fx-stats" aria-label="Números ilustrativos">
            <dl>
                {stats.map((stat) => (
                    <div key={stat.label} data-spot>
                        <dt>{stat.label}</dt>
                        <dd>{stat.prefix}<Ticker value={stat.value} />{stat.suffix}</dd>
                    </div>
                ))}
            </dl>
            <small>Números ilustrativos do modelo.</small>
        </section>
    );
}
