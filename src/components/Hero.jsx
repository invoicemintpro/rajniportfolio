const shots = [
    { src: '/assets/poker.webp', alt: 'Global Poker Heads Up multiplayer game', rotate: 6, x: '22%', y: '0%' },
    { src: '/assets/holiday.webp', alt: 'Holiday Wholesale e-commerce store', rotate: -6, x: '0%', y: '22%' },
    { src: '/assets/invoice.webp', alt: 'InvoiceMint Pro invoicing app', rotate: 2, x: '16%', y: '48%' }
];

const products = [
    'Holiday Wholesale',
    'InvoiceMint Pro',
    'Spenmon',
    'LiftMyTraffic',
    'New India Cooling',
    'The Scented Bohemian',
    'Travel By Kelly',
    'Contributor Company'
];

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-grid">
                <div className="hero-copy">
                    <h1 className="hero-title">
                        I build AI products and the integrations that connect them to customers.
                    </h1>
                    <p className="hero-lede">
                        I'm Rajni Ghevariya, a software engineer with 6+ years of experience. I connect products to
                        Salesforce, Zendesk, Twilio and Intercom, and turn customer data into LLM-ready datasets for GPT and Azure AI.
                    </p>
                    <div className="hero-actions">
                        <a href="#contact" className="btn btn-primary">Get in touch</a>
                        <a href="#case-studies" className="btn btn-ghost">See my work</a>
                    </div>
                </div>

                <div className="hero-stack" aria-hidden="true">
                    {shots.map((shot, i) => (
                        <figure
                            key={shot.src}
                            className="browser hero-shot"
                            style={{
                                left: shot.x,
                                top: shot.y,
                                zIndex: i + 1,
                                '--r': `${shot.rotate}deg`,
                                animationDelay: `${0.2 + i * 0.16}s`
                            }}
                        >
                            <div className="browser-bar"><span /><span /><span /></div>
                            <img src={shot.src} alt={shot.alt} />
                        </figure>
                    ))}
                </div>
            </div>

            <div className="container clients">
                <p className="clients-label">Products I've built and shipped</p>
                <ul className="clients-list">
                    {products.map((name) => (
                        <li key={name}>{name}</li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Hero;
