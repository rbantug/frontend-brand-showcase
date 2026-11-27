export interface ProductImage {
  src: string
  alt: string
}

export interface Product {
  slug: string
  name: string
  description: string
  flavorCombination: string
  image: ProductImage
  has3D: boolean
  modelPath?: string
}

export const products: Product[] = [
  {
    slug: 'raspberry-noir',
    name: 'Raspberry Noir',
    description: 'Bright raspberry meets deep dark chocolate — the unexpected is worth tasting.',
    flavorCombination: 'Raspberry and dark chocolate',
    image: {
      src: 'src/assets/images/products/raspberry-noir.jpg',
      alt: 'Raspberry Noir creation with raspberry and dark chocolate',
    },
    has3D: true,
    modelPath: '/models/products/raspberry-noir.glb',
  },
  {
    slug: 'pistachio-rose',
    name: 'Pistachio Rose',
    description: 'Nutty pistachio and delicate rose form an unexpectedly elegant pairing.',
    flavorCombination: 'Pistachio and rose',
    image: {
      src: 'src/assets/images/products/pistachio-rose.jpg',
      alt: 'Pistachio Rose creation with pistachio and rose',
    },
    has3D: false,
  },
  {
    slug: 'passion-fruit-caramel',
    name: 'Passion Fruit Caramel',
    description: 'Tangy passion fruit and sweet caramel collide in a bright, unexpected contrast.',
    flavorCombination: 'Passion fruit and caramel',
    image: {
      src: 'src/assets/images/products/passion-fruit-caramel.jpg',
      alt: 'Passion Fruit Caramel creation with passion fruit and caramel',
    },
    has3D: false,
  },
  {
    slug: 'matcha-sesame',
    name: 'Matcha Sesame',
    description: 'Earthy matcha and toasted sesame come together in a quietly unexpected pairing.',
    flavorCombination: 'Matcha and toasted sesame',
    image: {
      src: 'src/assets/images/products/matcha-sesame.jpg',
      alt: 'Matcha Sesame creation with matcha and toasted sesame',
    },
    has3D: false,
  },
  {
    slug: 'citrus-ember',
    name: 'Citrus Ember',
    description: 'Chili, citrus and dark chocolate spark a fiery, unexpected contrast.',
    flavorCombination: 'Chili, citrus and dark chocolate',
    image: {
      src: 'src/assets/images/products/citrus-ember.jpg',
      alt: 'Citrus Ember creation with chili, citrus and dark chocolate',
    },
    has3D: true,
    modelPath: '/models/products/citrus-ember.glb',
  },
  {
    slug: 'smoked-tea-caramel',
    name: 'Smoked Tea Caramel',
    description: 'Smoked tea and salted caramel weave a deep, unexpectedly smoky sweetness.',
    flavorCombination: 'Smoked tea and salted caramel',
    image: {
      src: 'src/assets/images/products/smoked-tea-caramel.jpg',
      alt: 'Smoked Tea Caramel creation with smoked tea and salted caramel',
    },
    has3D: false,
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug)
}
