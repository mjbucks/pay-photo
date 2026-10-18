import claireTrafton from '../../assets/couples/claire-trafton.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import megWill from '../../assets/couples/meg-will.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import lilyManny from '../../assets/couples/lily-manny.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import type { ManifestImage } from '../../types/image'

// The "you got all my love" polaroid gallery covers, in display order. `null` marks a couple whose
// photo hasn't been added to the source folder yet; their polaroid shows an empty frame until it is.
export const coupleGalleryImages: (ManifestImage | null)[] = [
  {
    picture: claireTrafton,
    alt: 'Couple sitting back to back in the grass, sharing a pair of wired earbuds',
    focus: '50% 33%',
  },
  { picture: megWill, alt: 'Couple holding hands and running through a snowy, fog-covered park' },
  {
    picture: lilyManny,
    alt: 'Pregnant woman in a white skirt holding hands with her partner on a dirt path through a field',
    focus: '50% 78%',
  },
  null, // Bella & Joey: couple cuddled together, holding up an ultrasound photo
  null, // Carly & Parker: couple embracing in tall grass beneath a willow
  null, // Mo & Walker: couple sitting on a truck tailgate
  null, // Allie & Elias: couple hugging on a lakeside lawn
  null, // Lexi & Buddy: couple dancing under trees at golden hour
  null, // Emily & Zach: man hugging his partner from behind
  null, // Morgan & Cooper: couple hugging by the water
]
