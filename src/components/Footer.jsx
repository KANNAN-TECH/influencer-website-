import { Link } from 'react-router-dom'
import { Instagram, Youtube, Twitter, Linkedin, Mail } from 'lucide-react'

const footerLinks = {
    quickLinks: [
        { label: 'Home', path: '/' },
        { label: 'About', path: '/about' },
        { label: 'Portfolio', path: '/portfolio' },
        { label: 'Services', path: '/services' },
    ],
    services: [
        { label: 'Brand Promotions', path: '/services' },
        { label: 'Sponsored Posts', path: '/services' },
        { label: 'Content Creation', path: '/services' },
        { label: 'Collaborations', path: '/services' },
    ],
    socials: [
        { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
        { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
        { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
        { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    ],
}

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="footer-logo">Influencer</span>
                        <p>
                            Content creator, digital storyteller, and brand collaborator.
                            Let's create something amazing together!
                        </p>
                        <div className="footer-socials">
                            {footerLinks.socials.map(social => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-icon"
                                    aria-label={social.label}
                                >
                                    <social.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            {footerLinks.quickLinks.map(link => (
                                <li key={link.label}>
                                    <Link to={link.path}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Services</h4>
                        <ul className="footer-links">
                            {footerLinks.services.map(link => (
                                <li key={link.label}>
                                    <Link to={link.path}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Contact</h4>
                        <ul className="footer-links">
                            <li>
                                <a href="mailto:hello@influencer.com">
                                    <Mail size={14} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                                    hello@influencer.com
                                </a>
                            </li>
                            <li>
                                <Link to="/contact">Send a Message</Link>
                            </li>
                            <li>
                                <Link to="/links">All Links</Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© {currentYear} Influencer. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
