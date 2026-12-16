import { Sparkles, Workflow, DatabaseZap, Layers } from 'lucide-react';

const services = [
    {
        icon: Sparkles,
        title: 'AI and LLM features',
        desc: 'LLM integrations with GPT, Claude and Azure AI: conversational AI, sentiment analysis, speech-to-text and predictive analytics.',
        tech: 'Python, GPT, Anthropic Claude, Azure AI'
    },
    {
        icon: Workflow,
        title: 'CRM and messaging integrations',
        desc: 'Connecting products to Salesforce, Zendesk, Intercom, Twilio, WhatsApp and Messenger, with reliable data flowing between them.',
        tech: 'REST APIs, Node.js, Microservices'
    },
    {
        icon: DatabaseZap,
        title: 'Data pipelines and analytics',
        desc: 'ETL pipelines that turn raw customer and sales data into clean, validated, LLM-ready datasets and reports.',
        tech: 'Python, Kafka, SQL, Pandas'
    },
    {
        icon: Layers,
        title: 'Full stack web and mobile',
        desc: 'Web apps, APIs and mobile apps, deployed and kept running on the cloud.',
        tech: 'React, Next.js, Node.js, Rails, React Native, AWS'
    }
];

const skillGroups = [
    { name: 'CRM and customer platforms', items: ['Salesforce', 'Zendesk', 'Intercom', 'Twilio', 'WhatsApp', 'Facebook Messenger', 'Google APIs'] },
    { name: 'AI and LLMs', items: ['GPT', 'Anthropic Claude', 'Azure AI', 'Conversational AI', 'Sentiment analysis', 'Speech-to-text', 'Predictive analytics'] },
    { name: 'Data and analytics', items: ['ETL pipeline design', 'Kafka', 'SQL', 'Pandas', 'NumPy', 'Data modeling', 'Exploratory data analysis'] },
    { name: 'Engineering', items: ['Python', 'JavaScript', 'TypeScript', 'Ruby', 'Node.js', 'Ruby on Rails', 'REST APIs', 'Microservices', 'System design', 'React.js', 'Next.js', 'React Native'] },
    { name: 'Databases and cloud', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Elasticsearch', 'Redis', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'NGINX', 'Git'] }
];

const Skills = () => {
    return (
        <section id="services" className="section section-tint">
            <div className="container">
                <div className="section-head">
                    <h2 className="section-title">What I do</h2>
                    <p className="section-lede">I build AI-powered, customer-facing products and connect them to the business systems teams already use.</p>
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

                <div className="skill-groups">
                    {skillGroups.map((group) => (
                        <div key={group.name} className="skill-group">
                            <h3>{group.name}</h3>
                            <ul className="toolbox-list">
                                {group.items.map((item) => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
