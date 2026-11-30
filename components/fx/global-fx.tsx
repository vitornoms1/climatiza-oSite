'use client';

// Efeitos globais: barra de progresso, holofote nos cards, botões magnéticos e ondulação no clique.
import { useEffect, useRef } from 'react';

const SPOT = '.service-card, .project-shot__media, [data-spot]';
const MAGNET = '.sky-cta, .brand-button, .footer-cta a, .fx-button';
const RIPPLE = `${MAGNET}, .owner-nav__contact, .faq-section__cta a`;

export function GlobalFx() {
    const bar = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let magnet: HTMLElement | null = null;

        const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            bar.current?.style.setProperty('transform', `scaleX(${max > 0 ? window.scrollY / max : 0})`);
        };

        const release = () => {
            if (magnet) magnet.style.translate = '';
            magnet = null;
        };

        const onMove = (event: PointerEvent) => {
            if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;

            const spot = event.target.closest<HTMLElement>(SPOT);
            if (spot) {
                const rect = spot.getBoundingClientRect();
                spot.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
                spot.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
            }

            if (reduced) return;
            const next = event.target.closest<HTMLElement>(MAGNET);
            if (next !== magnet) release();
            if (!next) return;
            magnet = next;
            const rect = next.getBoundingClientRect();
            const x = (event.clientX - rect.left - rect.width / 2) * 0.14;
            const y = (event.clientY - rect.top - rect.height / 2) * 0.22;
            next.style.translate = `${x}px ${y}px`;
        };

        const onClick = (event: MouseEvent) => {
            if (reduced || !(event.target instanceof Element)) return;
            const target = event.target.closest<HTMLElement>(RIPPLE);
            if (!target) return;
            const ripple = document.createElement('span');
            ripple.className = 'fx-ripple';
            ripple.style.left = `${event.clientX}px`;
            ripple.style.top = `${event.clientY}px`;
            document.body.appendChild(ripple);
            ripple.addEventListener('animationend', () => ripple.remove());
        };

        // Pausa as animações contínuas das áreas que estão fora da tela.
        const pauser = new IntersectionObserver(
            (entries) => entries.forEach((entry) => entry.target.classList.toggle('fx-paused', !entry.isIntersecting)),
            { rootMargin: '100px' },
        );
        document.querySelectorAll('.fx-ribbon, .fx-section, .sky').forEach((element) => pauser.observe(element));

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        document.addEventListener('pointermove', onMove, { passive: true });
        document.addEventListener('click', onClick);

        return () => {
            release();
            pauser.disconnect();
            window.removeEventListener('scroll', onScroll);
            document.removeEventListener('pointermove', onMove);
            document.removeEventListener('click', onClick);
        };
    }, []);

    return <div ref={bar} className="fx-progress" aria-hidden="true" />;
}
