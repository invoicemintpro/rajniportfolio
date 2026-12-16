import { MonitorSmartphone, Smartphone, Sparkles, CloudCog } from 'lucide-react';

const services = [
    {
        icon: MonitorSmartphone,
        title: 'Websites and web apps',
        desc: 'Fast, search-friendly websites and web apps, from online stores to admin dashboards and booking systems.',
        tech: 'React, Next.js, Node.js, PostgreSQL'
    },
    {
        icon: Smartphone,
        title: 'Mobile apps',
        desc: 'Android and iOS apps built with React Native, including real-time features, and published to the app stores.',
        tech: 'React Native, Socket.io, Firebase'
    },
    {
        icon: Sparkles,
        title: 'AI and automation',
        desc: 'Chatbots, LLM features and Python automations that answer customers and take repetitive work off your team.',
        tech: 'Python, LLMs, LangChain'
    },
    {
        icon: CloudCog,
        title: 'Cloud and DevOps',
        desc: 'Deployment, scaling and CI/CD on AWS and GCP, so your product stays fast and online as it grows.',
        tech: 'AWS, GCP, Docker'
    }
];

const toolbox = [
    'JavaScript', 'TypeScript', 'React', 'Next.js', 'React Native', 'Node.js', 'Python',
    'MongoDB', 'PostgreSQL', 'MySQL', 'Socket.io', 'WebSockets', 'SIP / VoIP',
    'AWS', 'GCP', 'Docker', 'Firebase', 'LLMs'
];

const Skills = () => {
    return (
        <section id="services" className="section section-tint">
            <div className="container">
                <div className="section-head">
                    <h2 className="section-title">What I can build for you</h2>
                    <p className="section-lede">One developer for the whole product: front end, back end, mobile, AI and the cloud it runs on.</p>
                </div>

                <div className="services-grid">
                    {services.map(({ icon: Icon, title, desc, tech }) => (
                        <article key={title} className="service">
                            <div className="service-icon"><Icon size={26} aria-hidden="true" /></div>
                            <h3>{title}</h3>
                            <p>{desc}</p>
                            <p className="service-tech">{tech}</p>
                        </article>
                    ))}
                </div>

                <div className="toolbox">
                    <h3 className="toolbox-title">Tools I use</h3>
                    <ul className="toolbox-list">
                        {toolbox.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Skills;
