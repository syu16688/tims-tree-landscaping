import { useState } from 'react'
import {
  Phone,
  Star,
  Leaf,
  Sprout,
  Flower2,
  Lamp,
  TreePine,
  CheckCircle2,
  MapPin,
  Clock,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react'
import {
  BIZ,
  SERVICES,
  GALLERY,
  TESTIMONIALS,
  type Service,
} from './data'

const FOREST = '#166534'
const BASE = import.meta.env.BASE_URL

const img = (name: string) => `${BASE}img/${name}.jpg`

const ICON: Record<Service['icon'], React.ReactNode> = {
  mower: <Sprout size={22} />,
  flower: <Flower2 size={22} />,
  sprout: <Sprout size={22} />,
  leaf: <Leaf size={22} />,
  lamp: <Lamp size={22} />,
  tree: <TreePine size={22} />,
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <Hero />
      <TrustStrip />
      <Services />
      <Gallery />
      <AboutTim />
      <Reviews />
      <QuoteSection />
      <Footer />
    </div>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [
    ['Services', '#services'],
    ['Our Work', '#work'],
    ['Reviews', '#reviews'],
    ['Contact', '#quote'],
  ]
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-black/5">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-extrabold tracking-tight">
          <span
            className="grid place-items-center w-9 h-9 rounded-xl text-white"
            style={{ backgroundColor: FOREST }}
          >
            <TreePine size={20} />
          </span>
          <span className="leading-tight">
            Tim's Tree
            <span className="block text-[11px] font-semibold text-[#57534e] -mt-0.5">
              & Landscaping
            </span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-1">
          {links.map(([l, h]) => (
            <a
              key={l}
              href={h}
              className="px-3 py-2 rounded-full text-sm font-medium text-[#1c1917]/70 hover:text-[#1c1917] hover:bg-black/[0.03]"
            >
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={BIZ.phoneHref}
            className="hidden sm:flex items-center gap-2 text-white font-semibold text-sm px-4 py-2.5 rounded-full"
            style={{ backgroundColor: FOREST }}
          >
            <Phone size={15} /> {BIZ.phone}
          </a>
          <button
            className="md:hidden p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-black/5 px-5 py-3 flex flex-col gap-1">
          {links.map(([l, h]) => (
            <a
              key={l}
              href={h}
              onClick={() => setOpen(false)}
              className="py-2 font-medium text-[#1c1917]/80"
            >
              {l}
            </a>
          ))}
          <a
            href={BIZ.phoneHref}
            className="mt-1 flex items-center gap-2 text-white font-semibold px-4 py-2.5 rounded-full w-fit"
            style={{ backgroundColor: FOREST }}
          >
            <Phone size={15} /> {BIZ.phone}
          </a>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${img('hero')})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/65" />
      <div className="relative max-w-6xl mx-auto px-5 py-28 sm:py-36 text-white">
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-3 py-1.5 rounded-full text-sm font-semibold mb-5">
          <Stars /> {BIZ.rating.toFixed(1)} · {BIZ.reviews} Google reviews
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] max-w-2xl">
          A yard you're proud of — without lifting a finger.
        </h1>
        <p className="mt-5 text-lg text-white/85 max-w-xl">
          Landscape design, lawn care, cleanups, and lighting in {BIZ.city} and the
          surrounding towns. Honest work, done when we say we'll do it.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#quote"
            className="flex items-center gap-2 text-white font-semibold px-6 py-3.5 rounded-full text-lg transition-transform hover:scale-[1.03]"
            style={{ backgroundColor: FOREST }}
          >
            Get a free estimate <ArrowRight size={19} />
          </a>
          <a
            href={BIZ.phoneHref}
            className="flex items-center gap-2 font-semibold px-6 py-3.5 rounded-full text-lg bg-white/95 text-[#1c1917] hover:bg-white"
          >
            <Phone size={18} /> {BIZ.phone}
          </a>
        </div>
      </div>
    </section>
  )
}

function Stars({ size = 15 }: { size?: number }) {
  return (
    <span className="inline-flex" style={{ color: '#f5b301' }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={size} fill="#f5b301" strokeWidth={0} />
      ))}
    </span>
  )
}

function TrustStrip() {
  const items = [
    'Free, no-pressure estimates',
    'Locally owned in Haverhill',
    'Reliable scheduling',
    'Fully insured',
  ]
  return (
    <div className="bg-[#166534] text-white">
      <div className="max-w-6xl mx-auto px-5 py-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-medium">
        {items.map((t) => (
          <span key={t} className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-300" /> {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function Services() {
  return (
    <section id="services" className="bg-[#f8faf5]">
      <div className="max-w-6xl mx-auto px-5 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-bold uppercase tracking-wide text-sm" style={{ color: FOREST }}>
            What we do
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
            Full-service care for your whole property
          </h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <ServiceCard key={s.title} s={s} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ s }: { s: Service }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-black/5 shadow-sm hover:shadow-xl hover:shadow-black/[0.06] transition-shadow">
      {s.img ? (
        <div className="h-44 overflow-hidden">
          <img
            src={img(s.img)}
            alt={s.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      ) : (
        <div
          className="h-44 flex items-center justify-center text-white"
          style={{ background: `linear-gradient(135deg, ${FOREST}, #0d3d20)` }}
        >
          <span className="opacity-90 scale-[2.2]">{ICON[s.icon]}</span>
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center gap-2">
          <span
            className="grid place-items-center w-9 h-9 rounded-lg text-white shrink-0"
            style={{ backgroundColor: FOREST }}
          >
            {ICON[s.icon]}
          </span>
          <h3 className="font-bold text-lg leading-tight">{s.title}</h3>
        </div>
        <p className="mt-3 text-[#57534e]">{s.desc}</p>
      </div>
    </div>
  )
}

function Gallery() {
  return (
    <section id="work" className="bg-white">
      <div className="max-w-6xl mx-auto px-5 py-20">
        <div className="flex items-end justify-between flex-wrap gap-3">
          <div>
            <p className="font-bold uppercase tracking-wide text-sm" style={{ color: FOREST }}>
              Our work
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Recent projects around town
            </h2>
          </div>
          <a
            href="#quote"
            className="hidden sm:flex items-center gap-1.5 font-semibold"
            style={{ color: FOREST }}
          >
            Start yours <ArrowRight size={17} />
          </a>
        </div>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY.map((g, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden group ${
                i === 0 ? 'col-span-2 lg:col-span-1 lg:row-span-2' : ''
              }`}
            >
              <img
                src={img(g.img)}
                alt={g.label}
                className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                  i === 0 ? 'h-64 lg:h-full' : 'h-40 sm:h-48'
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white text-sm font-semibold">{g.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutTim() {
  return (
    <section className="bg-[#fdf6ed]">
      <div className="max-w-6xl mx-auto px-5 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-bold uppercase tracking-wide text-sm" style={{ color: FOREST }}>
            Why neighbors call Tim
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
            One honest landscaper who actually shows up
          </h2>
          <p className="mt-5 text-[#57534e] text-lg">
            Tim's Tree & Landscaping is a locally owned crew serving {BIZ.city} and the
            surrounding towns. No call centers, no runaround — you deal with Tim, you get
            a fair price, and the job gets done right the first time.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-4">
            {[
              ['5.0★', 'Google rating'],
              [`${BIZ.reviews}`, 'Happy customers'],
              ['Same-week', 'Quote turnaround'],
              ['Insured', 'Peace of mind'],
            ].map(([n, l]) => (
              <div key={l} className="bg-white rounded-xl border border-black/5 p-4">
                <div className="text-2xl font-extrabold" style={{ color: FOREST }}>
                  {n}
                </div>
                <div className="text-sm text-[#57534e]">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-xl shadow-black/10">
          <img src={img('design')} alt="Finished landscaping project" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section id="reviews" className="bg-[#166534] text-white">
      <div className="max-w-6xl mx-auto px-5 py-20">
        <div className="text-center">
          <Stars size={20} />
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
            {BIZ.rating.toFixed(1)} stars from {BIZ.reviews} neighbors
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-white/10 backdrop-blur rounded-2xl p-6">
              <Stars />
              <p className="mt-3 text-white/95 leading-relaxed">“{t.quote}”</p>
              <p className="mt-4 text-sm font-semibold text-emerald-200">— {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function QuoteSection() {
  const [sent, setSent] = useState(false)
  return (
    <section id="quote" className="bg-white">
      <div className="max-w-6xl mx-auto px-5 py-20 grid lg:grid-cols-2 gap-12">
        <div>
          <p className="font-bold uppercase tracking-wide text-sm" style={{ color: FOREST }}>
            Get started
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
            Tell us about your yard
          </h2>
          <p className="mt-4 text-[#57534e] text-lg">
            Send a few details and Tim will get back to you — usually the same week — with
            a free, no-pressure estimate.
          </p>
          <div className="mt-8 space-y-4">
            <a href={BIZ.phoneHref} className="flex items-center gap-3">
              <span className="grid place-items-center w-11 h-11 rounded-xl text-white" style={{ backgroundColor: FOREST }}>
                <Phone size={20} />
              </span>
              <span>
                <span className="block text-sm text-[#57534e]">Call or text</span>
                <span className="font-bold text-lg">{BIZ.phone}</span>
              </span>
            </a>
            <div className="flex items-center gap-3">
              <span className="grid place-items-center w-11 h-11 rounded-xl text-white" style={{ backgroundColor: FOREST }}>
                <MapPin size={20} />
              </span>
              <span>
                <span className="block text-sm text-[#57534e]">Serving</span>
                <span className="font-semibold">{BIZ.areas.slice(0, 5).join(' · ')} & more</span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid place-items-center w-11 h-11 rounded-xl text-white" style={{ backgroundColor: FOREST }}>
                <Clock size={20} />
              </span>
              <span>
                <span className="block text-sm text-[#57534e]">Hours</span>
                <span className="font-semibold">Mon–Sat · Early & evening calls welcome</span>
              </span>
            </div>
          </div>
        </div>

        <div className="bg-[#f8faf5] rounded-3xl border border-black/5 p-7">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="grid place-items-center w-14 h-14 rounded-full text-white mb-4" style={{ backgroundColor: FOREST }}>
                <CheckCircle2 size={28} />
              </div>
              <h3 className="text-xl font-bold">Thanks — we got it!</h3>
              <p className="mt-2 text-[#57534e]">Tim will reach out shortly. For anything urgent, call {BIZ.phone}.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="space-y-3.5"
            >
              <div className="grid sm:grid-cols-2 gap-3.5">
                <input required placeholder="Your name" className="w-full rounded-xl border border-black/10 px-3.5 py-3 outline-none focus:border-[#166534] bg-white" />
                <input required placeholder="Phone" className="w-full rounded-xl border border-black/10 px-3.5 py-3 outline-none focus:border-[#166534] bg-white" />
              </div>
              <select className="w-full rounded-xl border border-black/10 px-3.5 py-3 outline-none focus:border-[#166534] bg-white text-[#1c1917]">
                <option>What do you need?</option>
                {SERVICES.map((s) => (
                  <option key={s.title}>{s.title}</option>
                ))}
              </select>
              <textarea rows={3} placeholder="Tell us a little about the project" className="w-full rounded-xl border border-black/10 px-3.5 py-3 outline-none focus:border-[#166534] bg-white" />
              <button
                type="submit"
                className="w-full text-white font-semibold py-3.5 rounded-full text-lg transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: FOREST }}
              >
                Request my free estimate
              </button>
              <p className="text-xs text-center text-[#57534e]">
                Demo form — submitting shows a confirmation but doesn't send anything yet.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#11261a] text-white/75 mt-auto">
      <div className="max-w-6xl mx-auto px-5 py-12 grid sm:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 text-white font-extrabold">
            <TreePine size={20} /> Tim's Tree & Landscaping
          </div>
          <p className="mt-3 text-sm">
            Honest, reliable landscaping for {BIZ.city} and the surrounding towns.
          </p>
          <div className="mt-3 flex items-center gap-1.5 text-sm">
            <Stars size={13} /> {BIZ.rating.toFixed(1)} · {BIZ.reviews} reviews
          </div>
        </div>
        <div>
          <div className="text-white font-semibold mb-3">Services</div>
          <ul className="space-y-1.5 text-sm">
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.title}>{s.title}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-white font-semibold mb-3">Contact</div>
          <a href={BIZ.phoneHref} className="block font-bold text-white text-lg">
            {BIZ.phone}
          </a>
          <p className="mt-2 text-sm">{BIZ.address}</p>
          <p className="mt-1 text-sm">Serving {BIZ.areas.slice(0, 4).join(', ')} & more</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 py-4 text-xs text-white/45 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Tim's Tree & Landscaping</span>
          <span>Sample website · built to show what's possible</span>
        </div>
      </div>
    </footer>
  )
}
