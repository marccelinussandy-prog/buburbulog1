export type MenuItem = {
  id: string
  name: string
  tagline: string
  price: number
  image: string
  badge?: string
  toppings: string[]
}

export const menu: MenuItem[] = [
  {
    id: 'original',
    name: 'Bubur Ayam Original',
    tagline: 'Bubur lembut klasik dengan suwiran ayam kampung.',
    price: 15000,
    image: '/images/bubur-original.png',
    badge: 'Favorit',
    toppings: ['Ayam suwir', 'Bawang goreng', 'Daun bawang', 'Kerupuk'],
  },
  {
    id: 'spesial',
    name: 'Bubur Ayam Spesial',
    tagline: 'Porsi mewah dengan sate ati, telur, dan topping melimpah.',
    price: 25000,
    image: '/images/bubur-spesial.png',
    badge: 'Best Seller',
    toppings: ['Ayam suwir', 'Sate ati ampela', 'Telur setengah matang', 'Cakwe', 'Kerupuk'],
  },
  {
    id: 'sayur',
    name: 'Bubur Sayur Sehat',
    tagline: 'Pilihan sehat penuh serat dengan sayuran segar & tahu.',
    price: 18000,
    image: '/images/bubur-sayur.png',
    badge: 'Sehat',
    toppings: ['Bayam', 'Jagung manis', 'Wortel', 'Tahu', 'Bawang goreng'],
  },
]

export const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(value)
