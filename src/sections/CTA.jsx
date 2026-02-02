import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
    return (
        <section className="cta">
            <div className="cta-bg" />

            <div className="container cta-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2>Let's Create Something Amazing Together</h2>
                    <p>
                        Ready to take your brand to the next level? Let's collaborate and create
                        content that resonates with your audience.
                    </p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
                    >
                        <a href="/contact" className="btn btn-primary">
                            Get in Touch
                            <ArrowRight size={18} />
                        </a>
                        <a href="/services" className="btn btn-secondary">
                            View Packages
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
