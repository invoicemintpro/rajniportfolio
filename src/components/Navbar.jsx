import { useState, useEffect } from 'react';

const navLinks = [
    { name: 'Case studies', id: 'case-studies' },
    { name: 'Work', id: 'work' },
    { name: 'Skills', id: 'services' },
    { name: 'Experience', id: 'journey' },
    { name: 'About', id: 'about' }
];

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 12);
            let current = 'home';
            for (const id of ['home', ...navLinks.map((l) => l.id), 'contact']) {
                const el = document.getElementById(id);
                if (el && window.scrollY >= el.offsetTop - 200) current = id;
            }
            setActiveSection(current);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
            <div className="container navbar-inner">
                <a href="#home" className="wordmark">Rajni<span>.</span></a>
                <nav className="nav-links" aria-label="Main">
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={`#${link.id}`}
                            className={activeSection === link.id ? 'active' : ''}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>
                <a href="#contact" className="btn btn-primary btn-small">Get in touch</a>
            </div>
        </header>
    );
};

export default Navbar;
