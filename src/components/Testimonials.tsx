import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Rina Kartika',
    role: 'Pelanggan Setia',
    quote:
      'Bubur paling enak yang pernah aku coba! Berasnya pulen banget, topping-nya melimpah. Langganan tiap weekend.',
  },
  {
    name: 'Budi Santoso',
    role: 'Karyawan Kantoran',
    quote:
      'Sarapan andalan sebelum ngantor. Pesan antarnya cepat dan buburnya selalu masih hangat pas sampai.',
  },
  {
    name: 'Dewi Anggraini',
    role: 'Ibu Rumah Tangga',
    quote:
      'Anak-anak suka banget bubur sayurnya. Rasanya sehat tapi tetap lezat. Terima kasih Bubur Bulog!',
  },
]

export default function Testimonials() {
  return (
    <section id="testimoni" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-sm font-bold uppercase tracking-wide text-primary">Testimoni</span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Kata Mereka Tentang Kami
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-sm"
            >
              <Quote className="h-8 w-8 text-primary" />
              <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <div className="mt-6 flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <figcaption className="mt-4 border-t border-border pt-4">
                <p className="font-bold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
