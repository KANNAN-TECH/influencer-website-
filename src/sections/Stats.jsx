import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import CountUp from 'react-countup'
import { Users, Eye, Video, Briefcase } from 'lucide-react'

const stats = [
    { icon: Users, value: 500000, suffix: '+', label: 'Followers' },
    { icon: Eye, value: 10, suffix: 'M+', label: 'Total Views' },
    { icon: Video, value: 500, suffix: '+', label: 'Videos & Reels' },
    { icon: Briefcase, value: 100, suffix: '+', label: 'Brand Collabs' },
]

function StatItem({ stat, index }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-50px' })

    return (
        <motion.div
            ref={ref}
            className="stat-item"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div className="stat-value">
                {isInView && (
                    <CountUp
                        end={stat.value}
                        duration={2.5}
                        separator=","
                        suffix={stat.suffix}
                    />
                )}
            </div>
            <div className="stat-label">{stat.label}</div>
        </motion.div>
    )
}

export default function Stats() {
    return (
        <section className="stats">
            <div className="container">
                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <StatItem key={stat.label} stat={stat} index={index} />
                    ))}
                </div>
            </div>
        </section>
    )
}
