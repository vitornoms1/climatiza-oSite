import { brand } from '@/lib/brand';

const words = ['Instalação', 'Higienização', 'Manutenção preventiva', 'Reparos', 'Climatização comercial', 'Split hi-wall', 'Cassete', 'Piso-teto'];

function Track({ items, reverse = false }: { items: React.ReactNode[]; reverse?: boolean }) {
    return (
        <div className={`fx-marquee${reverse ? ' fx-marquee--reverse' : ''}`}>
            {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1}>
                    {items.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            ))}
        </div>
    );
}

export function ServiceMarquee() {
    return (
        <div className="fx-ribbon">
            <Track items={words.map((word) => <span key={word} className="fx-ribbon__item">{word}<b aria-hidden="true">❄</b></span>)} />
        </div>
    );
}

const steps = [
    ['Contato', 'Você conta o que precisa e envia as medidas do ambiente.'],
    ['Visita técnica', 'Avaliamos o espaço, a elétrica e o melhor ponto de instalação.'],
    ['Orçamento', 'Proposta clara, com escopo, prazo e condições.'],
    ['Execução', 'Serviço com proteção do local, testes e orientação de uso.'],
];

export function Process() {
    return (
        <section id="processo" className="fx-section fx-process">
            <header data-scroll-reveal data-reveal="up">
                <p className="fx-label">Como funciona</p>
                <h2>Do primeiro contato ao <span className="fx-shimmer">ar na medida.</span></h2>
            </header>
            <ol>
                {steps.map(([title, copy], index) => (
                    <li key={title} data-spot data-scroll-reveal data-reveal="up" data-reveal-delay={String(index + 1)}>
                        <span className="fx-process__number">{index + 1}</span>
                        <h3>{title}</h3>
                        <p>{copy}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}

const testimonials = [
    ['Cliente exemplo A', 'Residência', 'Explicaram tudo antes de começar e deixaram o ambiente limpo.'],
    ['Cliente exemplo B', 'Loja', 'A manutenção foi agendada fora do horário de pico.'],
    ['Cliente exemplo C', 'Escritório', 'Orçamento fácil de entender e prazo combinado.'],
    ['Cliente exemplo D', 'Apartamento', 'Ajudaram a escolher a capacidade certa para o quarto.'],
    ['Cliente exemplo E', 'Consultório', 'Equipe cuidadosa e atenciosa do início ao fim.'],
];

export function Testimonials() {
    const cards = testimonials.map(([name, place, text]) => (
        <figure key={name} className="fx-quote">
            <blockquote>{text}</blockquote>
            <figcaption><strong>{name}</strong><small>{place}</small></figcaption>
        </figure>
    ));

    return (
        <section id="depoimentos" className="fx-section fx-testimonials">
            <header data-scroll-reveal data-reveal="up">
                <p className="fx-label">Depoimentos</p>
                <h2>O que um cliente da {brand.name} diria</h2>
                <p>Textos de exemplo. Substitua por avaliações reais antes de publicar.</p>
            </header>
            <Track items={cards} />
            <Track items={[...cards].reverse()} reverse />
        </section>
    );
}
