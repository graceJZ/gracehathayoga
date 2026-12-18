import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import siteConfig from '../siteConfig';
import './Navigation.css';

const links = [
    { to: '/#intro', label: 'About' },
    { to: '/#offerings', label: 'Practices' },
    { to: '/#future-class', label: 'Classes' },
    { to: '/#contact', label: 'Contact' },
];

const Navigation = () => {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    const location = useLocation();

    useEffect(() => {
        setOpen(false);
    }, [location]);

    return (
        <header className="navbar">
            <nav className="navbar-inner wrap">
                <Link to="/" className="navbar-brand" onClick={close}>
                    <img src="/logos/logo-mark.png" alt="" />
                    <span>{siteConfig.name}</span>
                </Link>
                <button
                    className={`navbar-toggle ${open ? 'is-open' : ''}`}
                    aria-label="Menu"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    <span />
                    <span />
                </button>
                <ul className={`navbar-links ${open ? 'is-open' : ''}`}>
                    {links.map(link => (
                        <li key={link.to}>
                            <HashLink smooth to={link.to} onClick={close}>{link.label}</HashLink>
                        </li>
                    ))}
                    <li>
                        <HashLink smooth to="/#future-class" className="btn btn-sun navbar-cta" onClick={close}>
                            Book a class
                        </HashLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Navigation;
