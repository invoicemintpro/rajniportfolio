const experiences = [
    {
        date: '2023 – Present',
        title: 'Senior Full Stack Developer',
        desc: 'Leading the development of high-performance real-time applications using Next.js and Node.js. Specializing in scalable architecture and real-time communication.',
        tags: ['React Native', 'Next.js', 'React.js', 'Node.js', 'PostgreSQL', 'Socket.io']
    },
    {
        date: '2020 – 2023',
        title: 'Full Stack Developer',
        desc: 'Developed robust backend systems and intuitive frontends. Focused on database optimization and high-concurrency websocket connections.',
        tags: ['Python', 'MongoDB', 'MySQL', 'Websocket', 'Javascript']
    },
    {
        date: '2017 – 2020',
        title: 'Software Engineer',
        desc: 'Started the journey by building communication platforms and integrating SIP protocols for enterprise-level VOIP solutions.',
        tags: ['SIP', 'Javascript', 'REST APIs', 'CSS3', 'HTML5']
    }
];

const Journey = () => {
    return (
        <section id="journey" className="section">
            <div className="container">
                <div className="section-head">
                    <h2 className="section-title">Experience</h2>
                </div>
                <ol className="timeline">
                    {experiences.map((exp) => (
                        <li key={exp.date} className="timeline-item">
                            <span className="timeline-date">{exp.date}</span>
                            <div className="timeline-body">
                                <h3>{exp.title}</h3>
                                <p>{exp.desc}</p>
                                <ul className="tags">
                                    {exp.tags.map((tag) => <li key={tag}>{tag}</li>)}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default Journey;
