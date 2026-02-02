import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const testimonials = [
    {
        id: 1,
        name: 'Sarah Johnson',
        role: 'Marketing Director, TechBrand',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        text: 'Working with this creator was an amazing experience! The content was authentic, engaging, and drove incredible results for our campaign.',
        rating: 5,
    },
    {
        id: 2,
        name: 'Michael Chen',
        role: 'CEO, Fashion Forward',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        text: 'The creativity and professionalism exceeded our expectations. Our sales increased by 40% after the collaboration!',
        rating: 5,
    },
    {
        id: 3,
        name: 'Emily Davis',
        role: 'Brand Manager, BeautyBox',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        text: 'Exceptional content quality and amazing audience engagement. We saw a 3x increase in our social media reach.',
        rating: 5,
    },
    {
        id: 4,
        name: 'Alex Thompson',
        role: 'Founder, HealthyLife',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        text: 'Authentic storytelling that truly resonated with our target audience. Would definitely collaborate again!',
        rating: 5,
    },
]

export default function Testimonials() {
    return (
        <section className="section testimonials">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">What Brands Say</h2>
                    <p className="section-subtitle">
                        Trusted by leading brands for authentic content creation
                    </p>
                </motion.div>

                <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={32}
                    slidesPerView={1}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    style={{ paddingBottom: '3rem' }}
                >
                    {testimonials.map((testimonial, index) => (
                        <SwiperSlide key={testimonial.id}>
                            <motion.div
                                className="glass-card testimonial-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className="testimonial-stars">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} size={18} fill="#fbbf24" />
                                    ))}
                                </div>

                                <p className="testimonial-text">"{testimonial.text}"</p>

                                <div className="testimonial-author">
                                    <img
                                        src={testimonial.avatar}
                                        alt={testimonial.name}
                                        className="testimonial-avatar"
                                    />
                                    <div className="testimonial-info">
                                        <h4>{testimonial.name}</h4>
                                        <p>{testimonial.role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    )
}
