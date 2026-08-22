import { Check } from 'lucide-react'
import { menu, formatRupiah } from '../data/menu'

export default function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-sm font-bold uppercase tracking-wide text-primary">Menu Kami</span>
          <h2 className="mt-2 text-balance text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Pilih Bubur Favoritmu
          </h2>
          <p className="mt-3 text-pretty text-muted-foreground">
            Setiap mangkuk dimasak dari beras Bulog premium dengan porsi mengenyangkan.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {menu.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image || '/placeholder.svg'}
                  alt={item.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-extrabold text-foreground">{item.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.tagline}</p>

                <ul className="mt-4 flex flex-1 flex-col gap-2">
                  {item.toppings.map((t) => (
                    <li key={t} className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="h-4 w-4 text-accent" />
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xl font-black text-foreground">{formatRupiah(item.price)}</span>
                  <a
                    href="#kontak"
                    className="rounded-full bg-foreground px-5 py-2.5 text-sm font-bold text-background transition-transform hover:scale-105"
                  >
                    Pesan
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
