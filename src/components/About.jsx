const stats = [
    { number: '6+', label: 'Years of professional experience' },
    { number: '5', label: 'Companies, including a US AI startup' },
];

const About = () => {
    return (
        <section id="about" className="section section-tint">
            <div className="container about-grid">
                <div>
                    <h2 className="section-title">About me</h2>
                    <div className="about-text">
                        <p>I'm a software engineer with 6+ years of professional experience building AI-powered, customer-facing products for CRM and communication platforms. Since 2022 I've worked remotely for Voiceplug, a voice-AI company in Palo Alto, connecting its product to Zendesk and Twilio and turning call transcripts into LLM-ready datasets for GPT and Azure AI.</p>
                        <p>I work closely with product, AI and business stakeholders, translating customer and operational needs into reliable technical solutions. Next, I want to bring that product and integration experience to technical-commercial work: solutions engineering, technical partnerships and AI product adoption.</p>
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
