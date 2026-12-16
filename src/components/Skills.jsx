import { LayoutDashboard, Sparkles, Workflow, DatabaseZap, Server, Compass } from 'lucide-react';

const services = [
    {
        icon: LayoutDashboard,
        title: 'Full-stack product development',
        desc: 'Production-ready apps built from scratch: architecture, authentication, dashboards, APIs and complex workflows, owned from first commit to launch.',
        tech: 'Next.js, React, TypeScript, Node.js, REST APIs'
    },
    {
        icon: Sparkles,
        title: 'AI engineering',
        desc: 'LLM features and AI-first products: RAG pipelines, embeddings and semantic search, AI agents and multi-step workflows, function calling, structured outputs and streaming responses.',
        tech: 'OpenAI, Anthropic Claude, Gemini, Azure AI, vector databases'
    },
    {
        icon: Workflow,
        title: 'Data pipelines and ETL',
        desc: 'Batch and streaming pipelines that pull data from Zendesk, Twilio, Salesforce and Intercom and turn it into clean, validated, LLM-ready datasets.',
        tech: 'Python, Node.js, Kafka, SQL, Pandas'
    },
    {
        icon: DatabaseZap,
        title: 'Databases and backend',
        desc: 'Schemas, relationships and migrations, authentication, authorization and Row Level Security, plus caching, queues and background jobs.',
        tech: 'Supabase, PostgreSQL, MongoDB, Elasticsearch, Redis'
    },
    {
        icon: Server,
        title: 'Cloud, deployment and DevOps',
        desc: 'Hosting and production environments, CI/CD pipelines and automated deployments, with monitoring of performance, errors and infrastructure costs.',
        tech: 'Vercel, AWS (EC2, S3, Lambda, RDS, CloudFront), Docker, Kubernetes'
    },
    {
        icon: Compass,
        title: 'Architecture and ownership',
        desc: 'Independent technical decisions, scalable and secure architecture, finding bottlenecks before they reach production, and debugging across the whole stack.',
        tech: 'System design, microservices, event-driven architecture'
    }
];

const skillGroups = [
    { name: 'Full stack', items: ['TypeScript', 'JavaScript', 'Python', 'Ruby', 'Node.js', 'Next.js', 'React.js', 'React Native', 'Ruby on Rails', 'REST APIs', 'Authentication and authorization', 'Dashboards and complex workflows'] },
    { name: 'AI and LLMs', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini', 'Azure AI', 'RAG pipelines', 'Embeddings', 'Vector databases', 'Semantic search', 'AI agents', 'Multi-step AI workflows', 'Function calling and tool use', 'Structured outputs', 'Streaming responses', 'Prompt engineering', 'Rate limits and cost optimisation', 'Conversational AI', 'Sentiment analysis', 'Speech-to-text', 'Predictive analytics'] },
    { name: 'Databases and backend', items: ['Supabase', 'PostgreSQL', 'Row Level Security', 'Schemas and migrations', 'MySQL', 'MongoDB', 'Elasticsearch', 'Redis', 'Caching', 'Message queues', 'Background jobs'] },
    { name: 'Cloud and DevOps', items: ['Vercel', 'AWS EC2', 'AWS S3', 'AWS Lambda', 'AWS RDS', 'AWS CloudFront', 'Azure', 'Docker', 'Kubernetes', 'NGINX', 'Linux', 'CI/CD', 'Git', 'Monitoring and logging', 'Automated testing'] },
    { name: 'Data engineering', items: ['ETL pipeline design', 'Kafka', 'SQL', 'Pandas', 'NumPy', 'Data modeling', 'Data validation', 'Exploratory data analysis'] },
    { name: 'Architecture', items: ['System design', 'Microservices', 'Event-driven architecture', 'SaaS products', 'Multi-tenant applications', 'MVP to production', 'Security and performance optimisation'] },
    { name: 'Integrations', items: ['Salesforce', 'Zendesk', 'Intercom', 'Twilio', 'WhatsApp', 'Facebook Messenger', 'Google APIs'] },
    { name: 'AI-assisted development', items: ['Claude Code', 'Cursor'] }
];

const Skills = () => {
    return (
        <section id="services" className="section section-tint">
            <div className="container">
                <div className="section-head">
                    <h2 className="section-title">What I do</h2>
                    <p className="section-lede">Full-stack product work, backed by the data pipelines and platform that keep it running.</p>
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
