import { Header } from '../../components/layout/Header/Header'
import { PricingSection } from '../../components/PricingSection/PricingSection'
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection'
import { headerImages } from '../../content/images/headers'
import { GallerySection } from './GallerySection'

const collections = [
  { name: 'the essentials', details: 'up to 4 hours - $2,200' },
  { name: 'the classic', details: 'up to 8 hours - $3,000' },
  { name: 'the forever', details: 'up to 10 hours - $3,800' },
]

export function Weddings() {
  return (
    <>
      <Header
        picture={headerImages.weddings.picture}
        alt={headerImages.weddings.alt}
        focus={headerImages.weddings.focus}
        heading="weddings"
        eyebrow={<a href="#pricing">View Pricing at the bottom</a>}
        eyebrowStyle="normal"
      />
      <GallerySection />
      <PricingSection
        heading="Wedding Collections"
        collections={collections}
        note="Full collections + all the little details are shared in my investment guide once you inquire!"
        noteMaxWidth="29rem"
      />
      <TestimonialsSection priorityCategory="wedding" />
    </>
  )
}
