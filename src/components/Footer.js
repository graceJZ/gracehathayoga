import React from 'react';
import { HashLink } from 'react-router-hash-link';
import siteConfig from '../siteConfig';
import './Footer.css';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-content wrap">
                <div className="footer-brand">
                    <div className="footer-mark">
                        <img src="/logos/logo-mark.png" alt="" />
                    </div>
                    <div>
                        <p className="footer-name">{siteConfig.name}</p>
                        <p className="footer-tagline">{siteConfig.tagline}</p>
                    </div>
                </div>
                <nav className="footer-links">
                    <HashLink smooth to="/#offerings">Practices</HashLink>
                    <HashLink smooth to="/#future-class">Classes</HashLink>
                    <HashLink smooth to="/#contact">Contact</HashLink>
                    <a href="/#/cancellation">Cancellation policy</a>
                </nav>
                <div className="footer-credentials">
                    {siteConfig.credentials.map(logo => (
                        <img key={logo.src} src={logo.src} alt={logo.alt} />
                    ))}
                </div>
            </div>
            <div className="footer-bottom wrap">
                <span>© {year} {siteConfig.name}</span>
                <span>{siteConfig.location}</span>
            </div>
        </footer>
    );
};

export default Footer;
