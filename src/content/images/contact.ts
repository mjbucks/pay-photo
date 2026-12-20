import running from '../../assets/contact/running.jpg?w=200;400;600&format=avif;webp;jpg&as=picture'
import grass from '../../assets/contact/grass.jpg?w=200;400;600&format=avif;webp;jpg&as=picture'
import proposal from '../../assets/contact/proposal.jpg?w=200;400;600&format=avif;webp;jpg&as=picture'
import heels from '../../assets/contact/heels.jpg?w=200;400;600&format=avif;webp;jpg&as=picture'
import ring from '../../assets/contact/ring.jpg?w=200;400;600&format=avif;webp;jpg&as=picture'
import flowers from '../../assets/contact/flowers.jpg?w=200;400;600&format=avif;webp;jpg&as=picture'
import hands from '../../assets/contact/hands.jpg?w=200;400;600&format=avif;webp;jpg&as=picture'
import snow from '../../assets/contact/snow.jpg?w=200;400;600&format=avif;webp;jpg&as=picture'
import type { ManifestImage } from '../../types/image'

// The 8 photos scattered around the inquiry form panel on the Contact page.
export const inquiryImages = {
  running: { picture: running, alt: 'Couple laughing and holding hands while walking down a sunlit road' } satisfies ManifestImage,
  grass: { picture: grass, alt: 'Couple lounging in the grass of a tree-lined park, leaning in nose to nose' } satisfies ManifestImage,
  proposal: {
    picture: proposal,
    alt: 'Man kneeling to propose in front of a stone fireplace in the woods',
  } satisfies ManifestImage,
  heels: {
    picture: heels,
    alt: 'Pale blue bridal heels with tulle bows hanging on a black railing beside a white wedding dress',
  } satisfies ManifestImage,
  ring: { picture: ring, alt: "Couple looking down at the woman's new engagement ring in a green field" } satisfies ManifestImage,
  flowers: { picture: flowers, alt: 'Hand holding a wildflower bouquet up against the sky' } satisfies ManifestImage,
  hands: { picture: hands, alt: "Close-up of a couple's clasped hands showing an engagement ring" } satisfies ManifestImage,
  snow: { picture: snow, alt: 'Couple laughing and catching snowflakes on their tongues' } satisfies ManifestImage,
}
