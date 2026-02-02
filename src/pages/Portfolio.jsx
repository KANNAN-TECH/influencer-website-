import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, ExternalLink } from 'lucide-react'
import VideoModal from '../components/VideoModal'

const filters = ['All', 'Reels', 'Posts', 'YouTube', 'Collabs']

const portfolioItems = [
    { id: 1, type: 'Reels', image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=400&fit=crop', title: 'Fashion Haul', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 2, type: 'Posts', image: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=400&h=400&fit=crop', title: 'Brand Photoshoot' },
    { id: 3, type: 'YouTube', image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&h=400&fit=crop', title: 'Day in My Life', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 4, type: 'Collabs', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=400&fit=crop', title: 'Nike Campaign' },
    { id: 5, type: 'Reels', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=400&fit=crop', title: 'Tech Review', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 6, type: 'Posts', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop', title: 'Summer Collection' },
    { id: 7, type: 'YouTube', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=400&fit=crop', title: 'Travel Vlog', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 8, type: 'Collabs', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', title: 'Beats Headphones' },
    { id: 9, type: 'Reels', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', title: 'Product Showcase', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 10, type: 'Posts', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop', title: 'Lifestyle Shot' },
    { id: 11, type: 'YouTube', image: 'https://images.unsplash.com/photo-1504805572947-34fad45aed93?w=400&h=400&fit=crop', title: 'Motivation Talk', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 12, type: 'Collabs', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', title: 'Adidas Collab' },
]

export default function Portfolio() {
    const [activeFilter, setActiveFilter] = useState('All')
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [currentVideo, setCurrentVideo] = useState(null)

    const filteredItems = activeFilter === 'All'
        ? portfolioItems
        : portfolioItems.filter(item => item.type === activeFilter)

    const openVideo = (videoUrl) => {
        setCurrentVideo(videoUrl)
        setIsModalOpen(true)
    }

    return (
        <main style={{ paddingTop: '100px' }}>
            <section className="section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="section-title">My Portfolio</h1>
                        <p className="section-subtitle">
                            Explore my best content across different platforms and formats
                        </p>
                    </motion.div>

                    {/* Filters */}
                    <motion.div
                        className="portfolio-filters"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        {filters.map(filter => (
                            <button
                                key={filter}
                                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                                onClick={() => setActiveFilter(filter)}
                            >
                                {filter}
                            </button>
                        ))}
                    </motion.div>

                    {/* Portfolio Grid */}
                    <motion.div className="portfolio-grid" layout>
                        <AnimatePresence mode="wait">
                            {filteredItems.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    className="portfolio-item"
                                    layout
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    onClick={() => item.videoUrl && openVideo(item.videoUrl)}
                                >
                                    <img src={item.image} alt={item.title} loading="lazy" />

                                    <div className="portfolio-item-overlay">
                                        <span style={{ color: 'var(--accent-primary)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                                            {item.type}
                                        </span>
                                        <h4 style={{ marginTop: '0.25rem' }}>{item.title}</h4>

                                        {item.videoUrl ? (
                                            <Play size={20} style={{ marginTop: '0.5rem' }} />
                                        ) : (
                                            <ExternalLink size={20} style={{ marginTop: '0.5rem' }} />
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            <VideoModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                videoUrl={currentVideo}
            />
        </main>
    )
}
