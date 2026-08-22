import { Star, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2 md:gap-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Beras Bulog Premium Berkualitas
          </span>

          <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground md:text-6xl">
            Bubur Lezat, <span className="text-primary">Tanpa Batas</span> Kehangatan.
          </h1>

          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Nikmati kehangatan bubur ayam spesial yang dimasak dari beras kualitas Bulog premium,
            dengan topping melimpah dan rasa rumahan yang bikin kangen.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#menu"
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105"
            >
              Lihat Menu
            </a>
            <a
              href="#kontak"
              className="rounded-full border border-border bg-card px-7 py-3.5 text-sm font-bold text-foreground transition-colors hover:bg-secondary"
            >
              Pesan Antar
            </a>
          </div>

          <div className="mt-9 flex items-center gap-5">
            <div className="flex items-center gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-bold text-foreground">4.9/5</span> dari 2.300+ pelanggan
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-primary/20 blur-2xl" aria-hidden />
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl shadow-foreground/10">
            <img
              src="/images/hero-bubur.png"
              alt="Semangkuk bubur ayam spesial dengan topping melimpah"
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl md:left-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground text-lg font-black">
              +
            </span>
            <div>
              <p className="text-sm font-bold leading-tight text-foreground">Topping Melimpah</p>
              <p className="text-xs text-muted-foreground">Gratis pilih 3 topping</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
