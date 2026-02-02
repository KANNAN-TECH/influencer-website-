import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton({ phoneNumber = '919876543210', message = 'Hi! I would like to collaborate with you.' }) {
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={28} fill="white" />
        </a>
    )
}
