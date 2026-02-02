import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'

const pricingPlans = [
    {
        name: 'Starter',
        price: '₹15,000',
        period: 'per post',
        features: [
            '1 Instagram Post',
            '1 Story Mention',
            'Product Photography',
            '24-Hour Delivery',
            'Usage Rights (30 days)',
        ],
        popular: false,
    },
    {
        name: 'Professional',
        price: '₹45,000',
        period: 'per campaign',
        features: [
            '3 Instagram Posts',
            '5 Story Mentions',
            '1 Reel (30 sec)',
            'Product Photography',
            '48-Hour Delivery',
            'Usage Rights (90 days)',
            'Engagement Report',
        ],
        popular: true,
    },
    {
        name: 'Premium',
        price: '₹1,00,000',
        period: 'per campaign',
        features: [
            '5 Instagram Posts',
            '10 Story Mentions',
            '3 Reels (30 sec each)',
            '1 YouTube Video',
            'Product Photography',
            'Priority Delivery',
            'Usage Rights (1 year)',
            'Detailed Analytics',
            'Brand Ambassador Option',
        ],
        popular: false,
    },
]

const collaborations = [
    { name: 'Nike', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/200px-Logo_NIKE.svg.png' },
    { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/100px-Apple_logo_black.svg.png' },
    { name: 'Samsung', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/200px-Samsung_Logo.svg.png' },
    { name: 'Adidas', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/200px-Adidas_Logo.svg.png' },
]

export default function Services() {
    return (
        <main style={{ paddingTop: '100px' }}>
            {/* Pricing Section */}
            <section className="section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="section-title">Work With Me</h1>
                        <p className="section-subtitle">
                            Choose a package that fits your brand's needs and budget
                        </p>
                    </motion.div>

                    <div className="pricing-grid">
                        {pricingPlans.map((plan, index) => (
                            <motion.div
                                key={plan.name}
                                className={`glass-card pricing-card ${plan.popular ? 'featured' : ''}`}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <h3 className="pricing-name">{plan.name}</h3>
                                <div className="pricing-price">
                                    {plan.price}
                                    <span> {plan.period}</span>
                                </div>

                                <ul className="pricing-features">
                                    {plan.features.map(feature => (
                                        <li key={feature}>
                                            <Check size={16} style={{ color: 'var(--accent-primary)', marginRight: '0.5rem', verticalAlign: 'middle' }} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <a href="/contact" className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%' }}>
                                    Get Started
                                    <ArrowRight size={18} />
                                </a>
                            </motion.div>
                        ))}
                    </div>

                    <motion.p
                        style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        Custom packages available. <a href="/contact" style={{ color: 'var(--accent-primary)' }}>Contact me</a> for bespoke collaborations.
                    </motion.p>
                </div>
            </section>

            {/* Past Collaborations */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title">Past Collaborations</h2>
                        <p className="section-subtitle">
                            I've worked with some amazing brands
                        </p>
                    </motion.div>

                    <motion.div
                        className="collab-grid"
                        style={{ maxWidth: '800px', margin: '0 auto', justifyItems: 'center' }}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        {collaborations.map((collab, index) => (
                            <motion.div
                                key={collab.name}
                                whileHover={{ scale: 1.1 }}
                                style={{
                                    padding: '2rem',
                                    background: 'var(--bg-card)',
                                    borderRadius: '1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    minHeight: '100px',
                                    width: '100%'
                                }}
                            >
                                <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-secondary)' }}>
                                    {collab.name}
                                </span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Services Detailed */}
            <section className="section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title">Services I Offer</h2>
                    </motion.div>

                    <div className="services-grid" style={{ marginTop: '3rem' }}>
                        {[
                            { title: 'Brand Promotions', desc: 'Authentic promotion of your products to my engaged audience.' },
                            { title: 'Sponsored Posts', desc: 'High-quality, creative content featuring your brand.' },
                            { title: 'Video Content', desc: 'Engaging reels, stories, and YouTube videos.' },
                            { title: 'Product Reviews', desc: 'Honest, detailed reviews that build trust.' },
                            { title: 'Event Coverage', desc: 'Live coverage of your launches and events.' },
                            { title: 'Brand Ambassador', desc: 'Long-term partnership as your brand face.' },
                        ].map((service, index) => (
                            <motion.div
                                key={service.title}
                                className="glass-card service-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <h3>{service.title}</h3>
                                <p>{service.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}
