const pipeline = [
    { stage: 'Sources', items: ['Zendesk', 'Twilio', 'Salesforce', 'Intercom'] },
    { stage: 'Stream and transform', items: ['Kafka', 'Python and Node.js ETL', 'Validation and tests'] },
    { stage: 'Store', items: ['PostgreSQL', 'MongoDB', 'Elasticsearch', 'Redis'] },
    { stage: 'Use', items: ['GPT, Claude and Azure AI', 'React dashboards', 'Analytics'] }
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
                        I build AI products end to end.
                    </h1>
                    <p className="hero-lede">
                        I'm Rajni Ghevariya, a full-stack, data and platform engineer with 6+ years of experience. I build
                        apps with Next.js, React, TypeScript and Supabase, AI features with OpenAI and Claude, data pipelines
                        with Python and Kafka, and ship them on AWS and Vercel.
                    </p>
                    <div className="hero-actions">
                        <a href="#contact" className="btn btn-primary">Get in touch</a>
                        <a href="#case-studies" className="btn btn-ghost">See my work</a>
                    </div>
                </div>

                <figure className="pipeline" aria-label="Example pipeline: customer data from Zendesk, Twilio, Salesforce and Intercom is streamed through Kafka and ETL into PostgreSQL, MongoDB, Elasticsearch and Redis, then used by GPT, Azure AI and analytics.">
                    <div className="pipeline-platform">
                        <span>Runs on AWS and Azure</span>
                        <span>Docker, Kubernetes, NGINX</span>
                    </div>
                    {pipeline.map((step, i) => (
                        <div key={step.stage} className="pipeline-step" style={{ animationDelay: `${0.15 + i * 0.15}s` }}>
                            <p className="pipeline-stage">{step.stage}</p>
                            <ul>
                                {step.items.map((item) => <li key={item}>{item}</li>)}
                            </ul>
                            {i < pipeline.length - 1 && (
                                <div className="pipeline-flow" aria-hidden="true"><span /></div>
                            )}
                        </div>
                    ))}
                </figure>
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
