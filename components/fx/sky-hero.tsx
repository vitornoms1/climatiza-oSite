'use client';

// Topo em camadas, inspirado no Zênite (Code Makers): céu, nuvens em três profundidades,
// aparelho flutuando e saída guiada pela rolagem. Sem bibliotecas de animação.
import { useEffect, useRef, type CSSProperties } from 'react';
import { brand } from '@/lib/brand';
import { AirParticles } from './air-particles';

type Cloud = { n: number; left: number; top: number; width: number; speed: number; flip?: boolean; wide?: boolean };

// left/top/width em % do palco. "wide" = some no celular.
const layers: Record<'far' | 'mid' | 'front', Cloud[]> = {
    far: [
        { n: 2, left: 3, top: 20, width: 14, speed: 95 },
        { n: 7, left: 74, top: 10, width: 11, speed: 120 },
        { n: 4, left: 86, top: 34, width: 15, speed: 105, wide: true },
        { n: 1, left: 52, top: 26, width: 22, speed: 140, flip: true, wide: true },
    ],
    mid: [
        { n: 3, left: -6, top: 44, width: 34, speed: 80 },
        { n: 6, left: 18, top: 62, width: 70, speed: 100 },
        { n: 1, left: 62, top: 52, width: 54, speed: 90, flip: true },
    ],
    front: [
        { n: 6, left: 28, top: 78, width: 78, speed: 62, flip: true },
        { n: 1, left: -24, top: 82, width: 80, speed: 70 },
        { n: 3, left: 74, top: 72, width: 38, speed: 55, flip: true, wide: true },
    ],
};

function Clouds({ name }: { name: keyof typeof layers }) {
    return (
        <div className={`sky__layer sky__layer--${name}`} aria-hidden="true">
            {layers[name].map((cloud, index) => (
                <span
                    key={index}
                    className={`sky__cloud${cloud.wide ? ' sky__cloud--wide' : ''}`}
                    style={{ left: `${cloud.left}%`, top: `${cloud.top}%`, '--w': cloud.width, '--drift': `${cloud.speed / 3}s`, '--offset': `${-index * 7}s` } as CSSProperties}
                >
                    <img src={`/zenite/nuvem-${cloud.n}.webp`} alt="" style={cloud.flip ? { scale: '-1 1' } : undefined} />
                </span>
            ))}
        </div>
    );
}

// Aparelho split desenhado em SVG, com as correntes de ar frio saindo por baixo.
function Unit() {
    return (
        <svg className="sky__unit" viewBox="0 0 640 400" aria-hidden="true">
            <defs>
                <linearGradient id="sky-body" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset=".65" stopColor="#eef6fc" />
                    <stop offset="1" stopColor="#bfd6e8" />
                </linearGradient>
                <linearGradient id="sky-air" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
                    <stop offset="1" stopColor="#8fdcff" stopOpacity="0" />
                </linearGradient>
            </defs>
            <g className="sky__air" fill="none" stroke="url(#sky-air)" strokeLinecap="round">
                {[130, 215, 300, 385, 470].map((x, index) => (
                    <path key={x} d={`M${x} 196 C ${x - 14} 240, ${x + 26 + index * 3} 262, ${x - 6 + (index - 2) * 22} 308 S ${x + (index - 2) * 40} 362, ${x + (index - 2) * 48} 394`} pathLength="100" style={{ animationDelay: `${-index * 0.55}s` }} strokeWidth={index % 2 ? 7 : 11} />
                ))}
            </g>
            <path d="M74 38 Q76 22 96 22 H544 Q564 22 566 38 L582 158 Q584 196 546 196 H94 Q56 196 58 158 Z" fill="url(#sky-body)" />
            <path d="M62 142 Q320 158 578 142" fill="none" stroke="#a9c4da" strokeWidth="2" />
            <path d="M104 166 H536 Q550 166 544 178 Q540 186 528 186 H112 Q100 186 96 178 Q90 166 104 166 Z" fill="#24466b" />
            <path d="M114 176 H526" stroke="#7fa6c6" strokeWidth="3" strokeLinecap="round" />
            <path d="M104 40 H536" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
            <text x="320" y="104" textAnchor="middle" className="sky__unit-brand">{brand.name}</text>
            <rect x="478" y="112" width="62" height="24" rx="12" fill="#0b2c52" />
            <text x="509" y="129" textAnchor="middle" className="sky__unit-temp">23°</text>
        </svg>
    );
}

export function SkyHero() {
    const ref = useRef<HTMLElement>(null);
    const temperature = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const hero = ref.current;
        if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const nav = document.querySelector<HTMLElement>('.owner-nav');
        const fine = window.matchMedia('(pointer: fine)').matches;
        let targetX = 0;
        let targetY = 0;
        let x = 0;
        let y = 0;
        let p = 0;
        let frame = 0;
        let visible = true;
        let written = '';

        const loop = () => {
            const distance = hero.offsetHeight - (hero.firstElementChild as HTMLElement).offsetHeight;
            const target = distance > 0 ? Math.min(Math.max(-hero.getBoundingClientRect().top + (nav?.offsetHeight ?? 0), 0) / distance, 1) : 0;
            p += (target - p) * 0.16;
            x += (targetX - x) * 0.08;
            y += (targetY - y) * 0.08;
            // Só escreve estilos quando algo muda de fato.
            const key = `${p.toFixed(3)}|${x.toFixed(3)}|${y.toFixed(3)}`;
            if (key !== written) {
                written = key;
                hero.style.setProperty('--p', p.toFixed(3));
                hero.style.setProperty('--mx', x.toFixed(3));
                hero.style.setProperty('--my', y.toFixed(3));
                hero.classList.toggle('sky--gone', p > 0.4);
            }
            if (visible) frame = requestAnimationFrame(loop);
        };

        const setNav = () => hero.style.setProperty('--nav', `${nav?.offsetHeight ?? 0}px`);
        const onMove = (event: PointerEvent) => {
            targetX = event.clientX / window.innerWidth - 0.5;
            targetY = event.clientY / window.innerHeight - 0.5;
        };
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            cancelAnimationFrame(frame);
            if (visible) frame = requestAnimationFrame(loop);
        });

        // A temperatura "cai" de 34° para 23° na entrada.
        const start = performance.now();
        let counter = 0;
        const count = (now: number) => {
            const t = Math.min(Math.max(now - start - 500, 0) / 2200, 1);
            if (temperature.current) temperature.current.textContent = String(Math.round(34 - 11 * (1 - (1 - t) ** 2)));
            if (t < 1) counter = requestAnimationFrame(count);
        };
        counter = requestAnimationFrame(count);

        setNav();
        observer.observe(hero);
        window.addEventListener('resize', setNav);
        if (fine) window.addEventListener('pointermove', onMove, { passive: true });

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
            cancelAnimationFrame(counter);
            window.removeEventListener('resize', setNav);
            window.removeEventListener('pointermove', onMove);
        };
    }, []);

    return (
        <section id="inicio" ref={ref} className="sky" aria-labelledby="sky-title">
            <div className="sky__stage">
                <Clouds name="far" />
                <Clouds name="mid" />
                <div className="sky__layer sky__layer--unit">
                    <div className="sky__float"><Unit /></div>
                </div>
                <Clouds name="front" />
                <div className="sky__mist" aria-hidden="true" />
                <AirParticles />

                <p className="sky__hud" aria-hidden="true">Ambiente <strong><span ref={temperature}>23</span>°C</strong></p>

                <div className="sky__copy">
                    <h1 id="sky-title" aria-label={`${brand.name}: climatização para o seu ambiente`}>
                        <span className="sky__name" aria-hidden="true">
                            {'Auralis'.split('').map((letter, index) => (
                                <span key={index} style={{ animationDelay: `${0.35 + index * 0.065}s` }}>{letter}</span>
                            ))}
                            <b>❄</b>
                        </span>
                    </h1>
                    <div className="sky__text">
                        <p>{brand.tagline}. {brand.description}</p>
                        <div>
                            <a href="#calculadora" className="sky-cta">Calcular meus BTUs <span aria-hidden="true">→</span></a>
                            <a href="#contato" className="sky-cta sky-cta--ghost">Pedir orçamento</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
