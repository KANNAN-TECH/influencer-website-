import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import VideoModal from '../components/VideoModal'
import 'swiper/css'
import 'swiper/css/pagination'

const featuredContent = [
    {
        id: 1,
        type: 'reel',
        image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=400&fit=crop',
        title: 'Behind the Scenes',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
        id: 2,
        type: 'post',
        image: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=400&h=400&fit=crop',
        title: 'Brand Photoshoot',
    },
    {
        id: 3,
        type: 'reel',
        image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&h=400&fit=crop',
        title: 'Day in My Life',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
        id: 4,
        type: 'post',
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=400&fit=crop',
        title: 'Event Coverage',
    },
    {
        id: 5,
        type: 'reel',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=400&fit=crop',
        title: 'Tutorial',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
]

export default function Featured() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [currentVideo, setCurrentVideo] = useState(null)

    const openVideo = (videoUrl) => {
        setCurrentVideo(videoUrl)
        setIsModalOpen(true)
    }

    return (
        <section className="featured section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Featured Content</h2>
                    <p className="section-subtitle">
                        Check out my latest posts, reels, and collaborations
                    </p>
                </motion.div>

                <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={24}
                    slidesPerView={1}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                        1280: { slidesPerView: 4 },
                    }}
                    style={{ paddingBottom: '3rem' }}
                >
                    {featuredContent.map((item, index) => (
                        <SwiperSlide key={item.id}>
                            <motion.div
                                className="featured-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                onClick={() => item.videoUrl && openVideo(item.videoUrl)}
                            >
                                <img src={item.image} alt={item.title} loading="lazy" />

                                <div className="featured-overlay">
                                    <span style={{ color: 'var(--accent-primary)', fontSize: '0.875rem' }}>
                                        {item.type.toUpperCase()}
                                    </span>
                                    <h4 style={{ marginTop: '0.25rem' }}>{item.title}</h4>
                                </div>

                                {item.type === 'reel' && (
                                    <div className="featured-play">
                                        <Play size={24} fill="white" />
                                    </div>
                                )}
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                    <a href="/portfolio" className="btn btn-secondary">
                        View All Content
                    </a>
                </div>
            </div>

            <VideoModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                videoUrl={currentVideo}
            />
        </section>
    )
}
