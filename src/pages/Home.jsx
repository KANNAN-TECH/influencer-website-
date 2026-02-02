import Hero from '../sections/Hero'
import Stats from '../sections/Stats'
import Featured from '../sections/Featured'
import ServicesPreview from '../sections/ServicesPreview'
import Testimonials from '../sections/Testimonials'
import CTA from '../sections/CTA'

export default function Home() {
    return (
        <>
            <Hero />
            <Stats />
            <Featured />
            <ServicesPreview />
            <Testimonials />
            <CTA />
        </>
    )
}
