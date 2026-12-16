import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    const stats = [
        { number: '7+', label: 'Years Experience' },
        { number: '50+', label: 'Projects Completed' },
        { number: '30+', label: 'Happy Clients' },
        { number: '5', label: 'Industry Awards' }
    ];

    return (
        <section id="about">
            <div className="container">
                <motion.h2 
                    className="section-title"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    About Me
                </motion.h2>
                <div className="about-grid">
                    <motion.div 
                        className="about-text"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <p>I'm a full stack developer who builds products end to end: from the database and APIs to the web and mobile apps your customers use, and the cloud infrastructure that keeps them running.</p>
                        <p style={{ marginTop: '1rem' }}>I've shipped e-commerce stores, B2B platforms, real-time multiplayer games and invoicing tools, and today I also build AI and LLM features such as chatbots and automations. You work directly with me, with clear communication from the first call to launch and beyond.</p>
                    </motion.div>
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <motion.div 
                                key={index} 
                                className="stat-card glass"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5, borderColor: 'var(--accent-color)' }}
                            >
                                <span className="stat-number">{stat.number}</span>
                                <span className="stat-label">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
