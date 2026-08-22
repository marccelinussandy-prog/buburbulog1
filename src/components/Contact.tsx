import { MapPin, Phone, Clock } from 'lucide-react'

const info = [
  { icon: MapPin, title: 'Alamat', lines: ['Jl. Sarapan Pagi No. 17', 'Jakarta Selatan'] },
  { icon: Phone, title: 'Pemesanan', lines: ['0812-3456-7890', 'WhatsApp & Telepon'] },
  { icon: Clock, title: 'Jam Buka', lines: ['Setiap Hari', '05.30 - 11.00 WIB'] },
]

export default function Contact() {
  return (
    <section id="kontak" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="overflow-hidden rounded-[2.5rem] bg-primary">
          <div className="grid gap-10 p-8 md:grid-cols-2 md:p-14">
            <div>
              <h2 className="text-balance text-3xl font-extrabold tracking-tight text-primary-foreground md:text-4xl">
                Pesan Buburmu Sekarang
              </h2>
              <p className="mt-4 max-w-md text-pretty leading-relaxed text-primary-foreground/80">
                Lapar? Jangan tunggu lama. Hubungi kami untuk pesan antar atau mampir langsung ke gerai
                kami dan nikmati bubur hangat berkualitas.
              </p>

              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block rounded-full bg-foreground px-8 py-3.5 text-sm font-bold text-background transition-transform hover:scale-105"
              >
                Pesan via WhatsApp
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1">
              {info.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl bg-card/60 p-5 backdrop-blur-sm"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-foreground text-background">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-bold text-foreground">{item.title}</p>
                    {item.lines.map((line) => (
                      <p key={line} className="text-sm text-foreground/70">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
