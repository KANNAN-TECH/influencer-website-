import { motion } from 'framer-motion'
import {
    Instagram,
    Youtube,
    Twitter,
    Linkedin,
    Mail,
    Globe,
    MessageCircle,
    Music
} from 'lucide-react'

const links = [
    { icon: Instagram, label: 'Instagram', href: 'https://instagram.com', className: 'instagram' },
    { icon: Youtube, label: 'YouTube', href: 'https://youtube.com', className: 'youtube' },
    { icon: Twitter, label: 'Twitter / X', href: 'https://twitter.com', className: 'twitter' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com', className: '' },
    { icon: Music, label: 'TikTok', href: 'https://tiktok.com', className: '' },
    { icon: Globe, label: 'Website', href: '/', className: '' },
    { icon: Mail, label: 'Email Me', href: 'mailto:hello@influencer.com', className: '' },
    { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/919876543210', className: '' },
]

export default function Links() {
    return (
        <div className="links-page">
            <div className="links-container">
                <motion.img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
                    alt="Profile"
                    className="links-avatar"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                />

                <motion.h1
                    className="links-name"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    @Influencer
                </motion.h1>

                <motion.p
                    className="links-bio"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    Content Creator • Digital Storyteller • Brand Collaborator
                </motion.p>

                <div className="link-buttons">
                    {links.map((link, index) => (
                        <motion.a
                            key={link.label}
                            href={link.href}
                            target={link.href.startsWith('http') ? '_blank' : undefined}
                            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className={`link-button ${link.className}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <link.icon size={20} />
                            {link.label}
                        </motion.a>
                    ))}
                </div>

                <motion.p
                    style={{
                        marginTop: '3rem',
                        color: 'var(--text-muted)',
                        fontSize: '0.875rem'
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    © 2024 Influencer. All rights reserved.
                </motion.p>
            </div>
        </div>
    )
}
