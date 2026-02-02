import { motion } from 'framer-motion'
import { ChevronDown, Users, Eye, Briefcase, Heart } from 'lucide-react'
import SocialIcons from '../components/SocialIcons'

export default function Hero() {
    const scrollToNext = () => {
        window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
    }

    return (
        <section className="hero">
            <div className="hero-bg" />

            <div className="container">
                <div className="hero-content">
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1>
                            Hey, I'm <span>Creator</span>
                        </h1>
                        <p className="hero-tagline">
                            Content Creator • Digital Storyteller • Brand Collaborator
                            <br />
                            Turning ideas into engaging content that connects with millions.
                        </p>

                        <div className="hero-cta">
                            <a href="/contact" className="btn btn-primary">
                                Let's Collaborate
                            </a>
                            <a href="/portfolio" className="btn btn-secondary">
                                View My Work
                            </a>
                        </div>

                        <SocialIcons />
                    </motion.div>

                    <motion.div
                        className="hero-image"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="hero-image-wrapper">
                            <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop"
                                alt="Influencer"
                            />
                        </div>

                        {/* Floating Stat Cards */}
                        <motion.div
                            className="stat-card stat-card-top"
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 1 }}
                        >
                            <div className="stat-card-icon followers">
                                <Users size={20} />
                            </div>
                            <div className="stat-card-content">
                                <span className="stat-card-value">500K+</span>
                                <span className="stat-card-label">Followers</span>
                            </div>
                        </motion.div>

                        <motion.div
                            className="stat-card stat-card-bottom"
                            initial={{ opacity: 0, scale: 0.8, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 1.2 }}
                        >
                            <div className="stat-card-icon collabs">
                                <Briefcase size={20} />
                            </div>
                            <div className="stat-card-content">
                                <span className="stat-card-value">100+</span>
                                <span className="stat-card-label">Brand Collabs</span>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                className="hero-scroll-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{
                    opacity: { delay: 1.5 },
                    y: { repeat: Infinity, duration: 1.5 }
                }}
                onClick={scrollToNext}
            >
                <span>Scroll Down</span>
                <ChevronDown size={20} />
            </motion.div>
        </section>
    )
}
