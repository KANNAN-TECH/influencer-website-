import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function VideoModal({ isOpen, onClose, videoUrl }) {
    if (!isOpen) return null

    return (
        <AnimatePresence>
            <motion.div
                className="video-modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className="video-modal-content"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    onClick={e => e.stopPropagation()}
                >
                    <button className="video-modal-close" onClick={onClose}>
                        <X size={32} />
                    </button>

                    {videoUrl && (
                        <iframe
                            src={videoUrl}
                            title="Video"
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    )
}
