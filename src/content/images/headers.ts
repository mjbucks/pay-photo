import homeHeader from '../../assets/headers/home.jpg?w=640;1200;1920;2560&format=avif;webp;jpg&as=picture'
import aboutHeader from '../../assets/headers/about.jpg?w=640;1200;1920;2560&format=avif;webp;jpg&as=picture'
import contactHeader from '../../assets/headers/contact.jpg?w=640;1200;1920;2560&format=avif;webp;jpg&as=picture'
import weddingsHeader from '../../assets/headers/weddings.jpg?w=640;1200;1920;2560&format=avif;webp;jpg&as=picture'
import couplesHeader from '../../assets/headers/couples.jpg?w=640;1200;1920;2560&format=avif;webp;jpg&as=picture'
import portraitsHeader from '../../assets/headers/portraits.jpg?w=640;1200;1920;2560&format=avif;webp;jpg&as=picture'
import type { ManifestImage } from '../../types/image'

// One entry per page's header background. Swap a photo by replacing its file at the path below.
export const headerImages = {
  home: { picture: homeHeader, alt: 'Couple walking arm in arm down a sunlit path at dusk' } satisfies ManifestImage,
  about: {
    picture: aboutHeader,
    alt: 'Couple laughing and holding hands in the ocean shallows at sunset',
  } satisfies ManifestImage,
  contact: {
    picture: contactHeader,
    alt: 'Photographer taking a photo of a pregnant woman standing in a golden, dry grass field at sunset',
  } satisfies ManifestImage,
  weddings: {
    picture: weddingsHeader,
    alt: 'Bride and groom walking arm in arm along a garden path toward a stand of tall trees',
    focus: '50% 60%',
  } satisfies ManifestImage,
  couples: {
    picture: couplesHeader,
    alt: 'Couple holding hands and spinning across a grassy lakeside lawn at golden hour',
    focus: '50% 95%',
  } satisfies ManifestImage,
  portraits: {
    picture: portraitsHeader,
    alt: 'Woman in a flowing white dress running across a grassy field toward a wall of weeping willows',
    focus: '50% 65%',
  } satisfies ManifestImage,
}
