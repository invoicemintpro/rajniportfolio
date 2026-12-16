import { PhoneCall } from 'lucide-react';

// Each case study is built from what the live product publicly shows.
// TODO: add a real `result` for each (e.g. users, orders, time to launch).
// A case study only shows its result line when `result` is filled in.
// TODO: confirm each `stack` line matches what you actually used.
const caseStudies = [
    {
        title: 'Live Call Monitoring',
        summary: 'Real-time call analytics for restaurant customer calls.',
        icon: PhoneCall,
        link: '',
        linkLabel: '',
        brief: 'Restaurants needed to see what was happening on their customer calls as it happened, and to understand how those conversations went.',
        built: [
            'Node.js microservices pipeline that processes call transcripts in real time',
            'React.js dashboard for monitoring and reporting on customer interactions',
            'Python and LLM processing that structures conversations for sentiment analysis and speech-to-text',
            'Deployed on AWS behind NGINX'
        ],
        stack: 'Node.js, React.js, Python, LLMs, AWS, NGINX',
        result: ''
    },
    {
        title: 'InvoiceMint Pro',
        summary: 'A free online invoice generator for freelancers and small businesses.',
        img: '/assets/invoice.webp',
        link: 'https://invoicemintpro.com/',
        linkLabel: 'Visit site',
        brief: 'Freelancers and small businesses needed a quick way to send professional, GST-compliant invoices without signing up for heavy accounting software.',
        built: [
            'Invoice builder that calculates taxes, discounts and totals automatically',
            'Customizable templates with the business logo, terms, tax rates and colors',
            'Support for more than 150 currencies and localized date formats',
            'PDF download, email to the client, and client and billing tracking',
            'Works without registration, with encrypted cloud storage'
        ],
        stack: 'React, Next.js, Node.js',
        result: ''
    },
    {
        title: 'Holiday Wholesale',
        summary: 'A B2B wholesale, import and dropshipping store on the web and on Android.',
        img: '/assets/holiday.webp',
        link: 'https://holidaywholesale.in/',
        linkLabel: 'Visit site',
        brief: 'An India-based wholesaler and importer wanted resellers to browse its catalog and order in bulk, both online and from their phones.',
        built: [
            'E-commerce website with categories, search, catalogs and a cart',
            'Companion Android app built with React Native and published on Google Play',
            'Wholesale and dropshipping ordering flows for business buyers'
        ],
        stack: 'React Native, React, Node.js',
        result: ''
    },
    {
        title: 'Global Poker Heads Up',
        summary: 'A real-time, one-on-one multiplayer poker game for mobile.',
        img: '/assets/poker.webp',
        link: '',
        linkLabel: '',
        brief: 'Build a heads-up poker game where two players compete live, with every card and bet synced instantly between phones.',
        built: [
            'React Native mobile app for Android',
            'Custom game API that runs the game rules on the server',
            'Real-time multiplayer so both players see every move instantly'
        ],
        stack: 'React Native, Node.js, Socket.io',
        result: ''
    }
];

const CaseStudies = () => {
    return (
        <section id="case-studies" className="section">
            <div className="container">
                <div className="section-head">
                    <h2 className="section-title">Case studies</h2>
                    <p className="section-lede">A closer look at products I've built: the problem, what I built and the tech behind it.</p>
                </div>

                <div className="cases">
                    {caseStudies.map((cs) => (
                        <article key={cs.title} className="case">
                            <div className="browser case-shot">
                                <div className="browser-bar"><span /><span /><span /></div>
                                {cs.img ? (
                                    <img src={cs.img} alt={`${cs.title} screenshot`} loading="lazy" />
                                ) : (
                                    <div className="work-placeholder"><cs.icon size={64} aria-hidden="true" /></div>
                                )}
                            </div>

                            <div className="case-body">
                                <h3 className="case-title">{cs.title}</h3>
                                <p className="case-summary">{cs.summary}</p>

                                <h4>The brief</h4>
                                <p>{cs.brief}</p>

                                <h4>What I built</h4>
                                <ul className="case-list">
                                    {cs.built.map((item) => <li key={item}>{item}</li>)}
                                </ul>

                                {cs.result && (
                                    <p className="case-result">{cs.result}</p>
                                )}

                                <p className="case-stack">Built with {cs.stack}</p>

                                {cs.link && (
                                    <a href={cs.link} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-small">
                                        {cs.linkLabel}
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CaseStudies;
