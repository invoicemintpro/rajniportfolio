const experiences = [
    {
        date: 'Sept 2022 – Present',
        title: 'Software Engineer, AI Products',
        company: 'Voiceplug',
        location: 'Palo Alto, CA (remote)',
        points: [
            'Built and maintained the integrations connecting a voice-AI product to Zendesk and Twilio, giving AI and product teams structured customer interaction data from Node.js and Python ETL pipelines.',
            'Turned call transcripts and conversational data into LLM-ready datasets for GPT and Azure AI, working with AI and product teams on sentiment analysis, speech-to-text and conversational AI features.',
            'Designed storage and retrieval layers across MongoDB and PostgreSQL for high-volume AI applications, and added automated data validation and test suites across pipeline stages.',
            'Resolved pipeline and API integration failures, improving the reliability of the reporting and analytics that downstream teams depend on.',
            'Developed Ruby on Rails product features, including RESTful APIs, ActiveRecord models and database migrations.'
        ],
        tags: ['Node.js', 'Python', 'Ruby on Rails', 'MongoDB', 'PostgreSQL', 'Kafka', 'GPT', 'Azure AI', 'Zendesk', 'Twilio']
    },
    {
        date: 'June 2022 – Aug 2022',
        title: 'MERN Stack Developer',
        company: 'Xcitech Infotech',
        location: 'Vadodara, India (contract)',
        points: [
            'Built integration layers connecting customer success platforms with social media and messaging channels, and resolved data flow issues between them.'
        ],
        tags: ['Node.js', 'React.js', 'MongoDB']
    },
    {
        date: 'May 2021 – June 2022',
        title: 'Software Engineer',
        company: 'Vasundhara Infotech',
        location: 'Surat, India',
        points: [
            'Delivered data-driven web applications for multiple client businesses, deployed and maintained on Apache/Linux servers.',
            'Improved search and response speed of large structured datasets by integrating Elasticsearch and Redis.'
        ],
        tags: ['Node.js', 'React.js', 'MongoDB', 'Elasticsearch', 'Redis', 'Linux']
    },
    {
        date: 'Mar 2020 – Apr 2021',
        title: 'Junior Web Developer',
        company: 'Dotmagic Infotech',
        location: 'Surat, India',
        points: [
            "Evaluated web architecture and data storage options with business stakeholders to help shape the company's e-commerce strategy.",
            'Wrote backend code for web application data flows.'
        ],
        tags: ['JavaScript', 'Node.js']
    },
    {
        date: 'Nov 2016 – Feb 2020',
        title: 'Web Developer Intern',
        company: 'Varniraj Infotech',
        location: 'Surat, India',
        points: [
            'Built front-end code with HTML, CSS and JavaScript for client projects.'
        ],
        tags: ['HTML', 'CSS', 'JavaScript']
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
                                <p className="timeline-company">{exp.company}, {exp.location}</p>
                                <ul className="timeline-points">
                                    {exp.points.map((point) => <li key={point}>{point}</li>)}
                                </ul>
                                <ul className="tags">
                                    {exp.tags.map((tag) => <li key={tag}>{tag}</li>)}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ol>
                <p className="education">
                    <strong>Education:</strong> B.E., Bhagwan Mahavir College of Engineering &amp; Technology, 2016
                </p>
            </div>
        </section>
    );
};

export default Journey;
