'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { brand } from '@/lib/brand';

const places = ['sua casa', 'sua loja', 'seu escritório', 'seu consultório'];

export function Quote() {
    const [index, setIndex] = useState(0);
    const [notice, setNotice] = useState('');

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = window.setInterval(() => setIndex((current) => (current + 1) % places.length), 2400);
        return () => window.clearInterval(timer);
    }, []);

    const send = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const message = `Olá! Quero um orçamento.\nServiço: ${data.get('service')}\nBairro: ${data.get('area')}\nDetalhes: ${data.get('details') || '-'}`;

        if (brand.whatsapp) {
            window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
            return;
        }
        setNotice('Modo demonstração: nada foi enviado. Com um número configurado, este pedido abre no WhatsApp.');
    };

    return (
        <section id="contato" className="fx-section fx-quote-form">
            <div className="fx-aurora" aria-hidden="true" />
            <header data-scroll-reveal data-reveal="left">
                <p className="fx-label">Orçamento</p>
                <h2>Clima ideal para <span key={index} className="fx-rotate">{places[index]}.</span></h2>
                <p>Preencha três campos e fale com a equipe da {brand.name}.</p>
            </header>
            <form onSubmit={send} className="fx-beam" data-scroll-reveal data-reveal="right">
                <label>Serviço
                    <select name="service" required>
                        <option>Instalação</option>
                        <option>Manutenção</option>
                        <option>Higienização</option>
                        <option>Reparo</option>
                        <option>Climatização comercial</option>
                    </select>
                </label>
                <label>Bairro
                    <input name="area" required autoComplete="address-level3" />
                </label>
                <label>Detalhes (opcional)
                    <textarea name="details" rows={3} />
                </label>
                <button type="submit" className="fx-button">Pedir orçamento <span aria-hidden="true">→</span></button>
                <p role="status">{notice}</p>
            </form>
        </section>
    );
}
