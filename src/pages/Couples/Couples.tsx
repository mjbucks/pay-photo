import { Header } from '../../components/layout/Header/Header'
import { PricingSection } from '../../components/PricingSection/PricingSection'
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection'
import { headerImages } from '../../content/images/headers'
import { GallerySection } from './GallerySection'

const collections = [
  { name: 'the sweetheart', details: '45 MINUTES — $300' },
  { name: 'the love birds', details: '90 MINUTES — $400' },
]

export function Couples() {
  return (
    <>
      <Header
        picture={headerImages.couples.picture}
        alt={headerImages.couples.alt}
        focus={headerImages.couples.focus}
        heading="couples"
        eyebrow={<a href="#pricing">View Pricing at the bottom</a>}
        eyebrowStyle="normal"
      />
      <GallerySection />
      <PricingSection
        heading="Couple Collections"
        collections={collections}
        note={
          <>
            Full collections + all the little details are shared in my investment guide once you inquire!
            <br />
            Looking for something different? I’m happy to create something around you.
          </>
        }
      />
      <TestimonialsSection priorityCategory="couple" />
    </>
  )
}
