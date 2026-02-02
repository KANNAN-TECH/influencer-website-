import { motion } from 'framer-motion'
import { Megaphone, Camera, Video, Palette, Users, TrendingUp } from 'lucide-react'

const services = [
    {
        icon: Megaphone,
        title: 'Brand Promotions',
        description: 'Authentic promotion of your brand to my engaged audience across all platforms.',
    },
    {
        icon: Camera,
        title: 'Sponsored Posts',
        description: 'High-quality, creative content that showcases your products naturally.',
    },
    {
        icon: Video,
        title: 'Video Content',
        description: 'Engaging reels, stories, and videos that capture attention and drive action.',
    },
    {
        icon: Palette,
        title: 'Content Creation',
        description: 'Professional photos and videos for your brand to use across channels.',
    },
    {
        icon: Users,
        title: 'Event Coverage',
        description: 'Live coverage and content creation for launches, events, and experiences.',
    },
    {
        icon: TrendingUp,
        title: 'Growth Strategy',
        description: 'Consultation on content strategy and audience growth for your brand.',
    },
]

export default function ServicesPreview() {
    return (
        <section className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">What I Offer</h2>
                    <p className="section-subtitle">
                        Partner with me to reach your target audience with authentic, engaging content
                    </p>
                </motion.div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            className="glass-card service-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="service-icon">
                                <service.icon size={32} />
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    style={{ textAlign: 'center', marginTop: '3rem' }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <a href="/services" className="btn btn-primary">
                        View Pricing & Packages
                    </a>
                </motion.div>
            </div>
        </section>
    )
}
