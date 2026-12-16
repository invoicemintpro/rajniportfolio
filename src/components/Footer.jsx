const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <p>&copy; {new Date().getFullYear()} Rajni Ghevariya</p>
                <a href="https://www.linkedin.com/in/rajnighevariya" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="#home">Back to top</a>
            </div>
        </footer>
    );
};

export default Footer;
