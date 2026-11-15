import { Header } from '../../components/layout/Header/Header'
import { PricingSection } from '../../components/PricingSection/PricingSection'
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection'
import { headerImages } from '../../content/images/headers'
import { GallerySection } from './GallerySection'

const collections = [
  { name: 'high school seniors', details: '1-hour - $425+' },
  { name: 'college grads', details: '30-minute - $175+' },
  { name: 'other', details: 'Custom collections are available depending on your vision!' },
]

export function Portraits() {
  return (
    <>
      <Header
        picture={headerImages.portraits.picture}
        alt={headerImages.portraits.alt}
        focus={headerImages.portraits.focus}
        heading="Portraits"
        eyebrow={<a href="#pricing">View Pricing at the bottom</a>}
        eyebrowStyle="normal"
      />
      <GallerySection />
      <PricingSection
        heading="Portrait Collections"
        collections={collections}
        note="Full collections + all the little details are shared in my investment guide once you inquire!"
        noteMaxWidth="29rem"
      />
      <TestimonialsSection priorityCategory="senior" />
    </>
  )
}
