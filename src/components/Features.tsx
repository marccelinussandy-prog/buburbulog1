import { Wheat, Clock, HandHeart, Truck } from 'lucide-react'

const features = [
  {
    icon: Wheat,
    title: 'Beras Bulog Premium',
    desc: 'Menggunakan beras berkualitas dari Bulog, pulen dan higienis di setiap mangkuk.',
  },
  {
    icon: Clock,
    title: 'Dimasak Fresh Setiap Hari',
    desc: 'Bubur dimasak segar setiap pagi, tanpa pengawet, dengan rasa rumahan otentik.',
  },
  {
    icon: HandHeart,
    title: 'Topping Melimpah',
    desc: 'Pilih topping favorit sepuasnya, dari ayam suwir hingga sate ati ampela.',
  },
  {
    icon: Truck,
    title: 'Antar Cepat & Hangat',
    desc: 'Pesan antar dengan kemasan tahan panas agar bubur tetap hangat sampai tujuan.',
  },
]

export default function Features() {
  return (
    <section id="keunggulan" className="scroll-mt-20 bg-dark py-16 text-dark-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-wide text-primary">Kenapa Kami</span>
            <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
              Kualitas yang Terasa di Setiap Suapan
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-dark-foreground/70">
              Kami percaya bubur yang baik berawal dari bahan yang baik. Itu sebabnya kami memilih beras
              Bulog premium dan bahan segar pilihan setiap hari.
            </p>
            <div className="mt-8 overflow-hidden rounded-3xl border border-white/10">
              <img
                src="/images/beras-bulog.png"
                alt="Beras Bulog premium berkualitas"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dark-foreground/70">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
