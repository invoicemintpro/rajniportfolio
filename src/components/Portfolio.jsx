import React from 'react';
import { motion } from 'framer-motion';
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

    const renderTechCards = (list) => list.map((project, index) => {
        const Icon = project.icon;
        const Tag = project.link ? motion.a : motion.div;
        const linkProps = project.link
            ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' }
            : {};
        return (
            <Tag
                key={project.title}
                {...linkProps}
                className="ai-card glass"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -10, borderColor: 'var(--accent-color)' }}
            >
                <div className="ai-card-icon"><Icon size={32} /></div>
                <span className="ai-card-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="ai-card-tags">
                    {project.tags.map((tag) => (
                        <span key={tag} className="ai-tag">{tag}</span>
                    ))}
                </div>
            </Tag>
        );
    });

    return (
        <section id="portfolio">
            <div className="container">
                <h2 className="section-title">AI/ML Projects</h2>
                <div className="portfolio-grid ai-grid">
                    {renderTechCards(aiProjects)}
                </div>

                <h2 className="section-title" style={{ marginTop: '5rem' }}>Cloud &amp; DevOps Projects</h2>
                <div className="portfolio-grid ai-grid">
                    {renderTechCards(cloudProjects)}
                </div>

                <h2 className="section-title" style={{ marginTop: '5rem' }}>Portfolio</h2>
                <div className="portfolio-grid">
                    {projects.map((project, index) => {
                        const Tag = project.link ? motion.a : motion.div;
                        const linkProps = project.link
                            ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' }
                            : {};
                        const Icon = project.icon;
                        return (
                            <Tag
                                key={project.title}
                                {...linkProps}
                                className="project-card glass"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                whileHover={{ y: -10, borderColor: 'var(--accent-color)' }}
                                style={{ textDecoration: 'none', display: 'block' }}
                            >
                                {project.img ? (
                                    <img src={project.img} alt={project.title} className="project-img" />
                                ) : (
                                    <div className="project-img project-icon-bg"><Icon size={96} /></div>
                                )}
                                <div className="project-info">
                                    <h3>{project.title}</h3>
                                    <p>{project.desc}</p>
                                </div>
                            </Tag>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
