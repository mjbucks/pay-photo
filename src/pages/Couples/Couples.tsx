import { Header } from '../../components/layout/Header/Header'
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection'
import { headerImages } from '../../content/images/headers'
import { GallerySection } from './GallerySection'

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
      <TestimonialsSection priorityCategory="couple" />
    </>
  )
}
