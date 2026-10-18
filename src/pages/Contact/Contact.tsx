import { Header } from '../../components/layout/Header/Header'
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection'
import { headerImages } from '../../content/images/headers'
import { InquirySection } from './InquirySection'

export function Contact() {
  return (
    <>
      <Header
        picture={headerImages.contact.picture}
        alt={headerImages.contact.alt}
        heading="lets chat!"
        eyebrow="Fill out the form below for all inquiries"
      />
      <InquirySection />
      <TestimonialsSection />
    </>
  )
}
