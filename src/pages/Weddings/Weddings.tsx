import { NotBuiltNotice } from '../../components/layout/NotBuiltNotice'
import { TestimonialsSection } from '../../components/TestimonialsSection/TestimonialsSection'

// Page design hasn't been provided yet; the testimonials carousel is in ahead of the rest.
export function Weddings() {
  return (
    <>
      <NotBuiltNotice />
      <TestimonialsSection priorityCategory="wedding" />
    </>
  )
}
