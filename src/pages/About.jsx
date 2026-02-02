import { motion } from 'framer-motion'
import { Download, Camera, Video, Palette, Mic, PenTool, Target } from 'lucide-react'

const journey = [
    { year: '2019', title: 'Started My Journey', description: 'Began creating content on Instagram, sharing lifestyle and travel moments.' },
    { year: '2020', title: 'First Brand Collaboration', description: 'Partnered with local brands and grew to 50K followers.' },
    { year: '2021', title: 'YouTube Launch', description: 'Expanded to YouTube with vlogs and tutorials, reaching 100K subscribers.' },
    { year: '2022', title: 'Major Brand Deals', description: 'Collaborated with international brands and reached 300K followers.' },
    { year: '2023', title: 'Multi-Platform Success', description: 'Crossed 500K followers across platforms with 100+ brand collaborations.' },
    { year: '2024', title: 'Content Studio', description: 'Launched my own content creation studio and expanded services.' },
]

const skills = [
    { icon: '📸', name: 'Photography' },
    { icon: '🎬', name: 'Videography' },
    { icon: '✂️', name: 'Video Editing' },
    { icon: '🎨', name: 'Graphic Design' },
    { icon: '📱', name: 'Social Media' },
    { icon: '📝', name: 'Content Writing' },
    { icon: '🎯', name: 'Marketing' },
    { icon: '🎙️', name: 'Public Speaking' },
]

export default function About() {
    return (
        <main>
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <motion.img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop"
                        alt="Profile"
                        className="about-image"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                    />

                    <motion.div
                        className="about-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h1 className="section-title">About Me</h1>
                        <p className="about-bio">
                            Hey there! I'm a passionate content creator, digital storyteller, and brand collaborator
                            with over 5 years of experience in the social media space. What started as a hobby has
                            transformed into my full-time career, allowing me to work with amazing brands and connect
                            with hundreds of thousands of people worldwide.
                            <br /><br />
                            My content focuses on lifestyle, fashion, tech, and travel - sharing authentic moments
                            and experiences that resonate with my audience. I believe in creating content that's not
                            just visually stunning but also genuinely helpful and entertaining.
                        </p>

                        <motion.a
                            href="/media-kit.pdf"
                            className="btn btn-primary"
                            style={{ marginTop: '2rem' }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Download size={18} />
                            Download Media Kit
                        </motion.a>
                    </motion.div>
                </div>
            </section>

            {/* Journey Timeline */}
            <section className="section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title">My Journey</h2>
                        <p className="section-subtitle">
                            From a hobby to a full-time career - here's how it all happened
                        </p>
                    </motion.div>

                    <div className="timeline">
                        {journey.map((item, index) => (
                            <motion.div
                                key={item.year}
                                className="timeline-item"
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className="timeline-dot" />
                                <div className="timeline-content">
                                    <span className="timeline-year">{item.year}</span>
                                    <h4>{item.title}</h4>
                                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="section-title">Skills & Expertise</h2>
                        <p className="section-subtitle">
                            What I bring to every collaboration
                        </p>
                    </motion.div>

                    <div className="skills-grid">
                        {skills.map((skill, index) => (
                            <motion.div
                                key={skill.name}
                                className="skill-item"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                            >
                                <div className="skill-icon">{skill.icon}</div>
                                <span>{skill.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}
