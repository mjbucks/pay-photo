import { Header } from '../../components/layout/Header/Header'
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection'
import { headerImages } from '../../content/images/headers'
import { CollectionsSection } from './CollectionsSection'
import { IntroSection } from './IntroSection'
import { MemoriesSection } from './MemoriesSection'
import { MomentsSection } from './MomentsSection'

export function Home() {
  return (
    <>
      <Header
        picture={headerImages.home.picture}
        alt={headerImages.home.alt}
        heading="capturing all love & milestones"
        eyebrow="Austin, TX + wherever you take me"
      />
      <MomentsSection />
      <CollectionsSection />
      <MemoriesSection />
      <IntroSection />
      <TestimonialsSection />
    </>
  )
}
