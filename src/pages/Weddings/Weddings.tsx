import { Header } from '../../components/layout/Header/Header'
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection'
import { headerImages } from '../../content/images/headers'
import { GallerySection } from './GallerySection'
import { PricingSection } from './PricingSection'

export function Weddings() {
  return (
    <>
      <Header
        picture={headerImages.weddings.picture}
        alt={headerImages.weddings.alt}
        heading="weddings"
        eyebrow={<a href="#pricing">View Pricing at the bottom</a>}
        eyebrowStyle="normal"
      />
      <GallerySection />
      <PricingSection />
      <TestimonialsSection priorityCategory="wedding" />
    </>
  )
}
