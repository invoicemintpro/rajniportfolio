const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <p>&copy; {new Date().getFullYear()} Rajni. All rights reserved.</p>
                <a href="#home">Back to top</a>
            </div>
        </footer>
    );
};

export default Footer;
