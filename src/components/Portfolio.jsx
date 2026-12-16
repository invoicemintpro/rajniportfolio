import { useState } from 'react';
import { Database, Bot, Code2, Wallet, Hospital, PhoneCall, Siren } from 'lucide-react';

const Portfolio = () => {
    const projects = [
        {
            title: 'Spenmon',
            desc: 'Personal finance app to track spending and manage money.',
            icon: Wallet,
            link: 'https://spenmon.com/'
        },
        {
            title: 'Holiday Wholesale App',
            desc: 'React Native B2B Dropshipping and Wholesale e-commerce mobile application.',
            img: '/assets/holiday_app.webp',
            link: 'https://play.google.com/store/apps/details?id=com.holiday.ecommerce'
        },
        {
            title: 'Global Poker Heads Up',
            desc: 'Real-time multiplayer React Native poker application and custom game API backend.',
            img: '/assets/poker.webp',
            link: 'https://play.google.com/store/apps/details?id=com.global.poker.headsup.online'
        },
        {
            title: 'Holiday Wholesale',
            desc: 'E-commerce platform for holiday and seasonal wholesale.',
            img: '/assets/holiday.webp',
            link: 'https://holidaywholesale.in/'
        },
        {
            title: 'LiftMyTraffic',
            desc: 'A premium traffic growth and marketing analytics platform.',
            img: '/assets/traffic.webp',
            link: 'https://liftmytraffic.com/'
        },
        {
            title: 'InvoiceMint Pro',
            desc: 'Sleek invoicing and billing management system.',
            img: '/assets/invoice.webp',
            link: 'https://invoicemintpro.com/'
        },
        {
            title: 'New India Cooling',
            desc: 'Industrial cooling and HVAC service management portal.',
            img: '/assets/cooling.webp',
            link: 'https://newindiacoolingsystem.com/'
        },

        {
            title: 'Contributor Company',
            desc: 'Corporate B2B platform for team collaboration and growth.',
            img: '/assets/contributor.webp',
            link: 'https://contributor.company/'
        },
        {
            title: 'The Scented Bohemian',
            desc: 'Luxury fragrance and lifestyle e-commerce boutique.',
            img: '/assets/scented.webp',
            link: 'https://thescentedbohemian.ca/'
        },
        {
            title: 'Travel By Kelly',
            desc: 'Bespoke travel agency and booking experience.',
            img: '/assets/travel.webp',
            link: 'https://www.travelbykelly.ca/'
        }
    ];

    const aiProjects = [
        {
            title: 'OpsResolve AI',
            desc: 'AI-powered incident investigation, operational intelligence and controlled remediation. Supabase with Row Level Security, RAG over runbooks with pgvector, OpenAI, Claude and Gemini advice that an engineer must approve, and an AWS SQS, Lambda and S3 archive.',
            categories: ['AI / LLM', 'Platform'],
            tags: ['Next.js', 'TypeScript', 'Supabase', 'pgvector', 'OpenAI', 'Claude', 'Gemini', 'AWS'],
            icon: Siren,
            link: 'https://github.com/rajnighevariya/opsresolve-ai'
        },
        {
            title: 'Live Call Monitoring',
            desc: 'Real-time call analytics for restaurant customer calls: a Node.js microservices pipeline processing live call transcripts, with a React.js dashboard for monitoring and reporting. Python and LLMs structure the conversations for sentiment analysis and speech-to-text.',
            categories: ['Data engineering', 'Platform', 'AI / LLM', 'Python'],
            tags: ['Node.js', 'React.js', 'Python', 'LLMs', 'AWS', 'NGINX'],
            icon: PhoneCall,
            link: ''
        },
        {
            title: 'Hospital Application',
            desc: 'Healthcare data platform with a microservices backend for structured (PostgreSQL) and unstructured (MongoDB) data, Kafka streaming, Redis caching, and Python/LLM predictive analytics on AWS.',
            categories: ['Data engineering', 'Platform', 'Machine learning', 'AI / LLM', 'Data analytics', 'Python'],
            tags: ['Node.js', 'React.js', 'MongoDB', 'PostgreSQL', 'Redis', 'Kafka', 'Python', 'AWS'],
            icon: Hospital,
            link: ''
        },
        {
            title: 'E-commerce Sales Data Pipeline',
            desc: 'End-to-end Python ETL pipeline loading e-commerce order data into PostgreSQL, cleaning missing values, duplicates and inconsistent formats, then analysing sales trends and customer purchasing patterns.',
            categories: ['Data engineering', 'Data analytics', 'Python'],
            tags: ['Python', 'Pandas', 'NumPy', 'SQL', 'PostgreSQL'],
            icon: Database,
            link: ''
        },
        // TODO: add real details for these two projects
        {
            title: 'Chatbot Project',
            desc: 'AI chatbot powered by a large language model that answers user questions in natural language.',
            categories: ['AI / LLM', 'Python'],
            tags: ['Python', 'LLMs', 'Conversational AI'],
            icon: Bot,
            link: ''
        },
        {
            title: 'Automation Project',
            desc: 'Automation that removes repetitive manual work through scripts, scheduled jobs and API integrations.',
            categories: ['Python'],
            tags: ['Python', 'Node.js', 'REST APIs'],
            icon: Code2,
            link: ''
        }
    ];

    const filters = ['All', 'Data engineering', 'Platform', 'AI / LLM', 'Machine learning', 'Data analytics', 'Python'];
    const [activeFilter, setActiveFilter] = useState('All');
    const visibleAiProjects = activeFilter === 'All'
        ? aiProjects
        : aiProjects.filter((p) => p.categories.includes(activeFilter));

    const linkLabel = (url) => {
        if (url.includes('play.google.com')) return 'View on Google Play';
        return 'Visit site';
    };

    const renderList = (list) => (
        <ul className="stack-list">
            {list.map((project) => {
                const Icon = project.icon;
                return (
                    <li key={project.title} className="stack-item">
                        <div className="stack-icon"><Icon size={22} aria-hidden="true" /></div>
                        <div>
                            <h4>
                                {project.link
                                    ? <a href={project.link} target="_blank" rel="noopener noreferrer">{project.title}</a>
                                    : project.title}
                            </h4>
                            <p>{project.desc}</p>
                            <ul className="stack-categories">
                                {project.categories.map((c) => <li key={c}>{c}</li>)}
                            </ul>
                            <p className="stack-tags">{project.tags.join(', ')}</p>
                        </div>
                    </li>
                );
            })}
        </ul>
    );

    return (
        <section id="work" className="section">
            <div className="container">
                <div className="section-head">
                    <h2 className="section-title">Selected work</h2>
                    <p className="section-lede">Live products I've built as a developer, from e-commerce stores and business tools to real-time games.</p>
                </div>

                <div className="work-grid">
                    {[...projects].sort((a, b) => Boolean(b.img) - Boolean(a.img)).map((project) => {
                        const Icon = project.icon;
                        const Wrapper = project.link ? 'a' : 'div';
                        const linkProps = project.link
                            ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' }
                            : {};
                        return (
                            <Wrapper key={project.title} className="work-item" {...linkProps}>
                                <div className="browser work-frame">
                                    <div className="browser-bar"><span /><span /><span /></div>
                                    {project.img ? (
                                        <img src={project.img} alt={`${project.title} screenshot`} loading="lazy" />
                                    ) : (
                                        <div className="work-placeholder"><Icon size={56} aria-hidden="true" /></div>
                                    )}
                                </div>
                                <div className="work-meta">
                                    <h3>{project.title}</h3>
                                    {project.link && <span className="work-link">{linkLabel(project.link)}</span>}
                                </div>
                                <p className="work-desc">{project.desc}</p>
                            </Wrapper>
                        );
                    })}
                </div>

                <div className="stack-section">
                    <h3 className="stack-heading">Data, platform and AI projects</h3>
                    <div className="filters" role="group" aria-label="Filter projects by category">
                        {filters.map((f) => (
                            <button
                                key={f}
                                type="button"
                                className={`filter ${activeFilter === f ? 'is-active' : ''}`}
                                aria-pressed={activeFilter === f}
                                onClick={() => setActiveFilter(f)}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                    {renderList(visibleAiProjects)}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
