import { useState } from 'react';

const Contact = () => {
    const [status, setStatus] = useState('idle');

    // TODO: this form does not send messages anywhere yet.
    // Connect it to an email service (e.g. Web3Forms) before relying on it.
    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        setTimeout(() => {
            setStatus('sent');
            e.target.reset();
            setTimeout(() => setStatus('idle'), 3000);
        }, 1500);
    };

    const label = { idle: 'Send message', sending: 'Sending…', sent: 'Message sent' }[status];

    return (
        <section id="contact" className="section">
            <div className="container">
                <div className="contact-panel">
                    <div className="contact-intro">
                        <h2 className="contact-title">Have a project in mind?</h2>
                        <p>Tell me what you want to build: a new app, an AI feature, or help with an existing product. I'll get back to you with questions and next steps.</p>
                    </div>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <label>
                            <span>Your name</span>
                            <input type="text" name="name" autoComplete="name" required />
                        </label>
                        <label>
                            <span>Email</span>
                            <input type="email" name="email" autoComplete="email" required />
                        </label>
                        <label>
                            <span>About your project</span>
                            <textarea name="message" rows="5" required />
                        </label>
                        <button
                            type="submit"
                            className={`btn btn-sun ${status === 'sent' ? 'is-sent' : ''}`}
                            disabled={status === 'sending'}
                        >
                            {label}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
