'use client';

// Estimativa de BTUs pela regra prática: 600 por m² (800 com sol), mais 600 por pessoa extra e por equipamento.
import { useState } from 'react';

const sizes = [9000, 12000, 18000, 24000, 30000, 36000, 48000, 60000];

export function Calculator() {
    const [area, setArea] = useState(15);
    const [people, setPeople] = useState(2);
    const [devices, setDevices] = useState(1);
    const [sunny, setSunny] = useState(false);

    const btu = area * (sunny ? 800 : 600) + Math.max(people - 1, 0) * 600 + devices * 600;
    const suggested = sizes.find((size) => size >= btu);
    const fill = Math.min(btu / 60000, 1);

    const fields = [
        { label: 'Área do ambiente', unit: 'm²', value: area, set: setArea, min: 6, max: 60 },
        { label: 'Pessoas', unit: '', value: people, set: setPeople, min: 1, max: 12 },
        { label: 'Equipamentos ligados', unit: '', value: devices, set: setDevices, min: 0, max: 10 },
    ];

    return (
        <section id="calculadora" className="fx-section fx-calc">
            <header data-scroll-reveal data-reveal="up">
                <p className="fx-label">Calculadora</p>
                <h2>Quantos <span className="fx-shimmer">BTUs</span> o seu ambiente pede?</h2>
            </header>
            <div className="fx-calc__card fx-beam" data-scroll-reveal data-reveal="scale">
                <div className="fx-calc__fields">
                    {fields.map((field) => (
                        <label key={field.label}>
                            <span>{field.label}<output>{field.value} {field.unit}</output></span>
                            <input type="range" min={field.min} max={field.max} value={field.value} onChange={(event) => field.set(Number(event.target.value))} />
                        </label>
                    ))}
                    <button type="button" className="fx-switch" role="switch" aria-checked={sunny} onClick={() => setSunny(!sunny)}>
                        <i aria-hidden="true" /> Bate sol forte
                    </button>
                </div>
                <div className="fx-calc__result">
                    <svg viewBox="0 0 200 200" aria-hidden="true">
                        <circle cx="100" cy="100" r="86" />
                        <circle className="fx-calc__arc" cx="100" cy="100" r="86" pathLength="1" style={{ strokeDashoffset: 1 - fill }} />
                    </svg>
                    <p aria-live="polite">
                        <small>Sugestão</small>
                        <strong key={suggested}>{suggested ? suggested.toLocaleString('pt-BR') : '60.000+'}</strong>
                        <small>BTU/h</small>
                    </p>
                </div>
                <p className="fx-calc__note">Estimativa inicial ({btu.toLocaleString('pt-BR')} BTU/h). A capacidade final depende de uma avaliação técnica.</p>
            </div>
        </section>
    );
}
