import { Database, Brain, Bot, Code2, Wallet, Hospital, Cloud, CloudCog, Container, GitBranch } from 'lucide-react';

const Portfolio = () => {
    const projects = [
        {
            title: 'Spenmon',
            desc: 'Personal finance app to track spending and manage money.',
            icon: Wallet,
            link: 'https://spenmon.com/'
        },
        {
            title: 'Hospital Management System',
            desc: 'Manages patients, appointments, doctors and billing for a hospital.',
            icon: Hospital,
            link: ''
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

    // TODO: replace descriptions/tags/links with your real project details
    const aiProjects = [
        {
            title: 'Data Engineering Pipeline',
            category: 'Data Engineering',
            desc: 'Scalable ETL pipeline that ingests, cleans and transforms raw data into an analytics-ready warehouse.',
            tags: ['Python', 'Apache Spark', 'Airflow', 'SQL'],
            icon: Database,
            link: ''
        },
        {
            title: 'AI Prediction Model',
            category: 'AI / Machine Learning',
            desc: 'Machine learning model trained on real-world data to predict outcomes, with feature engineering and evaluation.',
            tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
            icon: Brain,
            link: ''
        },
        {
            title: 'Chatbot Project',
            category: 'LLM / Generative AI',
            desc: 'AI chatbot powered by a large language model that answers user questions in natural language.',
            tags: ['Python', 'LLM', 'LangChain', 'Vector DB'],
            icon: Bot,
            link: ''
        },
        {
            title: 'Automation Project',
            category: 'Python Automation',
            desc: 'Python automation that removes repetitive manual work through scripts, scheduled jobs and API integrations.',
            tags: ['Python', 'FastAPI', 'BeautifulSoup', 'REST APIs'],
            icon: Code2,
            link: ''
        }
    ];

    // TODO: replace descriptions/tags/links with your real project details
    const cloudProjects = [
        {
            title: 'AWS Cloud Deployment',
            category: 'AWS',
            desc: 'Deployed and scaled a production web application on AWS with load balancing, auto scaling and managed databases.',
            tags: ['EC2', 'S3', 'RDS', 'Lambda', 'CloudFront'],
            icon: Cloud,
            link: ''
        },
        {
            title: 'GCP Data & App Platform',
            category: 'Google Cloud',
            desc: 'Built and hosted services on Google Cloud using serverless containers and managed data storage.',
            tags: ['Cloud Run', 'BigQuery', 'Cloud Storage', 'Pub/Sub'],
            icon: CloudCog,
            link: ''
        },
        {
            title: 'CI/CD Pipeline',
            category: 'DevOps',
            desc: 'Automated build, test and deployment pipeline so every push ships safely to production.',
            tags: ['GitHub Actions', 'Jenkins', 'Docker', 'Terraform'],
            icon: GitBranch,
            link: ''
        },
        {
            title: 'Containerized Microservices',
            category: 'DevOps',
            desc: 'Containerized services orchestrated with Kubernetes, with monitoring and zero-downtime rollouts.',
            tags: ['Docker', 'Kubernetes', 'Helm', 'Prometheus'],
            icon: Container,
            link: ''
        }
    ];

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

                <div className="stack-columns">
                    <div>
                        <h3 className="stack-heading">AI, data and automation</h3>
                        {renderList(aiProjects)}
                    </div>
                    <div>
                        <h3 className="stack-heading">Cloud and DevOps</h3>
                        {renderList(cloudProjects)}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
