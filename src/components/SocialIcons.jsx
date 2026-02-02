import { Instagram, Youtube } from 'lucide-react'

const socials = [
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram', className: 'social-btn-instagram' },
    { icon: Youtube, href: 'https://youtube.com', label: 'YouTube', className: 'social-btn-youtube' },
]

export default function SocialIcons({ size = 18 }) {
    return (
        <div className="hero-socials">
            {socials.map(social => (
                <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`social-btn ${social.className}`}
                >
                    <social.icon size={size} />
                    <span>{social.label}</span>
                </a>
            ))}
        </div>
    )
}
