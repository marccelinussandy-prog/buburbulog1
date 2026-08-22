import { Soup } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 md:flex-row">
        <a href="#beranda" className="flex items-center gap-2 font-extrabold text-foreground">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Soup className="h-5 w-5" />
          </span>
          <span className="text-lg tracking-tight">
            Bubur<span className="text-primary">Bulog</span>
          </span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-muted-foreground">
          <a href="#menu" className="hover:text-foreground">Menu</a>
          <a href="#keunggulan" className="hover:text-foreground">Keunggulan</a>
          <a href="#testimoni" className="hover:text-foreground">Testimoni</a>
          <a href="#kontak" className="hover:text-foreground">Kontak</a>
        </nav>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Bubur Bulog
        </p>
      </div>
    </footer>
  )
}
