// TODO: confirm these numbers are accurate before publishing
const stats = [
    { number: '7+', label: 'Years experience' },
    { number: '50+', label: 'Projects completed' },
    { number: '30+', label: 'Happy clients' },
    { number: '5', label: 'Industry awards' }
];

const About = () => {
    return (
        <section id="about" className="section section-tint">
            <div className="container about-grid">
                <div>
                    <h2 className="section-title">About me</h2>
                    <div className="about-text">
                        <p>I'm a full stack developer who builds products end to end: from the database and APIs to the web and mobile apps your customers use, and the cloud infrastructure that keeps them running.</p>
                        <p>I've shipped e-commerce stores, B2B platforms, real-time multiplayer games and invoicing tools, and today I also build AI and LLM features such as chatbots and automations. You work directly with me, with clear communication from the first call to launch and beyond.</p>
                    </div>
                </div>
                <dl className="stats">
                    {stats.map((stat) => (
                        <div key={stat.label} className="stat">
                            <dt>{stat.label}</dt>
                            <dd>{stat.number}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
};

export default About;
