// Years are counted from 2017, the start of the Experience timeline.
// TODO: confirm "Projects delivered" is accurate before publishing
const careerStart = 2017;
const stats = [
    { number: `${new Date().getFullYear() - careerStart}+`, label: 'Years building software' },
    { number: '50+', label: 'Projects delivered' },
    { number: '11', label: 'Live products featured here' },
    { number: '2', label: 'Android apps published' }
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
