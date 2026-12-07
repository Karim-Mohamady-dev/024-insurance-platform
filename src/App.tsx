import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { en, ar } from './i18n'
import {
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle,
  FileText,
  Globe,
  HandHeart,
  HouseLine,
  List,
  Scales,
  X,
} from '@phosphor-icons/react'

type Dict = typeof en
type Lang = 'en' | 'ar'
type Legal = 'privacy' | 'terms' | 'cookies' | null

const SLUG = '024-insurance-platform'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('is-visible')
            io.disconnect()
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal min-w-0 ${className}`}>
      {children}
    </div>
  )
}

function Logo({ tone = 'ink' }: { tone?: 'ink' | 'light' }) {
  return (
    <span className="flex items-center gap-2">
      <span
        aria-hidden="true"
        className={`grid h-8 w-8 place-items-center rounded-[10px] ${tone === 'light' ? 'bg-white/15' : 'bg-navy'}`}
      >
        <Scales size={16} weight="fill" className="text-sun" />
      </span>
      <span className={`font-display text-[18px] font-bold tracking-[-0.03em] ${tone === 'light' ? 'text-white' : 'text-navy'}`}>
        Aman
      </span>
    </span>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return (localStorage.getItem(`lang-${SLUG}`) as Lang) || 'en'
    } catch {
      return 'en'
    }
  })
  const t: Dict = (lang === 'ar' ? ar : en) as unknown as Dict
  const rtl = lang === 'ar'

  const [menuOpen, setMenuOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(0)
  const [legal, setLegal] = useState<Legal>(null)
  const [plan, setPlan] = useState(1)
  const [cover, setCover] = useState(0)
  const [cookie, setCookie] = useState<string | null>(() => {
    try {
      return localStorage.getItem(`cookie-${SLUG}`)
    } catch {
      return null
    }
  })

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
    document.title = t.meta.title
    try {
      localStorage.setItem(`lang-${SLUG}`, lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang, rtl, t.meta.title])

  const navLinks = [
    { href: '#cover', label: t.nav.cover },
    { href: '#compare', label: t.nav.compare },
    { href: '#claims', label: t.nav.claims },
    { href: '#faq', label: t.nav.faq },
  ]

  const types = t.quote.types as unknown as { name: string; detail: string; price: string }[]
  const benefits = t.benefits.items as unknown as { title: string; text: string }[]
  const rows = t.compare.rows as unknown as { label: string; values: string[] }[]
  const plans = t.compare.plans as unknown as string[]
  const claims = t.claims.items as unknown as { title: string; text: string }[]
  const faqs = t.faq.items as unknown as { q: string; a: string }[]
  const benefitIcons = [FileText, Scales, HandHeart, HouseLine]

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: { name?: string; email?: string } = {}
    if (!name.trim()) next.name = t.form.errorName
    if (!EMAIL_RE.test(email.trim())) next.email = t.form.errorEmail
    setErrors(next)
    if (Object.keys(next).length === 0) setSubmitted(true)
  }

  const setCookieChoice = (v: string) => {
    try {
      localStorage.setItem(`cookie-${SLUG}`, v)
    } catch {
      /* storage unavailable */
    }
    setCookie(v)
  }

  const cell = (v: string) => {
    if (v === 'yes') return <Check size={15} weight="bold" className="mx-auto text-navy" aria-label={t.compare.yes} />
    if (v === 'no') return <X size={14} weight="bold" className="mx-auto text-line" aria-label={t.compare.no} />
    return <span className="text-[12.5px]">{v}</span>
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-sky text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.nav.skip}
      </a>

      {/* ---------- Header ---------- */}
      <header className="sticky top-0 z-40 border-b border-line bg-sky/92 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-6 px-5">
          <a href="#top" aria-label="Aman">
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-[13px] font-medium text-mute transition-colors hover:text-navy">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              aria-label={t.nav.language}
              className="flex items-center gap-1.5 rounded-[10px] border border-line bg-white px-2.5 py-1.5 text-[12px] font-medium text-mute transition-colors hover:border-navy hover:text-navy"
            >
              <Globe size={13} aria-hidden="true" />
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <span className="hidden sm:block">
              <a href="#quote" className="btn btn-navy !px-4 !py-2 text-[12.5px]">
                {t.nav.cta}
              </a>
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              className="grid h-8 w-8 place-items-center rounded-[10px] border border-line bg-white text-ink md:hidden"
            >
              {menuOpen ? <X size={16} aria-hidden="true" /> : <List size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile" className="border-t border-line px-5 py-3 md:hidden">
            <div className="flex flex-col">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-line py-3 text-[14px] text-mute"
                >
                  {l.label}
                </a>
              ))}
              <a href="#quote" onClick={() => setMenuOpen(false)} className="btn btn-navy mt-3">
                {t.nav.cta}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section id="top" className="px-5 pt-12 pb-14 sm:pt-16">
          <div className="mx-auto grid max-w-[1160px] items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
            <Reveal>
              <p className="label">{t.hero.eyebrow}</p>
              <h1 className="display mt-4 max-w-[16ch] text-navy">{t.hero.title}</h1>
              <p className="lead mt-5 max-w-[44ch]">{t.hero.subtitle}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="#quote" className="btn btn-navy">
                  {t.hero.cta}
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </a>
                <a href="#compare" className="btn btn-outline">
                  {t.hero.secondary}
                </a>
              </div>
              <p className="mt-5 text-[11.5px] leading-relaxed text-mute">{t.hero.proof}</p>
            </Reveal>

            {/* quote card */}
            <Reveal>
              <div id="quote" className="card scroll-mt-24 overflow-hidden">
                <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
                  <p className="font-display text-[14.5px] font-bold">{t.quote.label}</p>
                  <span className="rounded-full bg-sky px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.1em] text-navy2 rtl:tracking-normal">
                    {t.misc.demo}
                  </span>
                </div>
                <div className="px-4 pt-3">
                  <p className="text-[11px] text-mute">{t.quote.sub}</p>
                  <div className="mt-3 space-y-2" role="group" aria-label={t.quote.label}>
                    {types.map((ty, i) => {
                      const active = cover === i
                      return (
                        <button
                          key={ty.name}
                          type="button"
                          onClick={() => setCover(i)}
                          aria-pressed={active}
                          className={`flex w-full items-center justify-between gap-3 rounded-[10px] border px-3 py-2.5 text-start transition-colors ${
                            active ? 'border-navy bg-navy text-white' : 'border-line bg-white hover:border-navy/40'
                          }`}
                        >
                          <span className="min-w-0">
                            <span className="block text-[12.5px] font-semibold">{ty.name}</span>
                            <span className={`block truncate text-[10.5px] ${active ? 'text-white/65' : 'text-mute'}`}>{ty.detail}</span>
                          </span>
                          <span className="shrink-0 text-end">
                            <span className="block text-[13px] font-bold tabular-nums">{ty.price}</span>
                            <span className={`block text-[9px] ${active ? 'text-white/60' : 'text-mute'}`}>{t.quote.period}</span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  <dl className="mt-3 space-y-1.5 border-t border-line pt-3 text-[11.5px]">
                    <div className="flex justify-between gap-3">
                      <dt className="text-mute">{t.quote.excess}</dt>
                      <dd className="font-medium">{t.quote.excessValue}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-mute">{t.quote.waiting}</dt>
                      <dd className="font-medium">{t.quote.waitingValue}</dd>
                    </div>
                  </dl>
                  <a href="#get" className="btn btn-sun mt-4 mb-3 w-full">
                    {t.quote.cta}
                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                </div>
                <p className="border-t border-line px-4 py-2.5 text-[10px] text-mute">{t.quote.caption}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Benefits ---------- */}
        <section id="cover" className="scroll-mt-20 border-y border-line bg-white/70 px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-[1160px]">
            <Reveal className="max-w-[50ch]">
              <p className="label">{t.benefits.eyebrow}</p>
              <h2 className="h-section mt-3">{t.benefits.title}</h2>
              <p className="lead mt-3">{t.benefits.subtitle}</p>
            </Reveal>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {benefits.map((b, i) => {
                const Icon = benefitIcons[i % benefitIcons.length]
                return (
                  <Reveal key={b.title}>
                    <article className="card flex h-full gap-4 p-5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-sky text-navy">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="h-card">{b.title}</h3>
                        <p className="body-text mt-1.5">{b.text}</p>
                      </div>
                    </article>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* ---------- Compare ---------- */}
        <section id="compare" className="scroll-mt-20 px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-[1160px]">
            <Reveal className="max-w-[52ch]">
              <p className="label">{t.compare.eyebrow}</p>
              <h2 className="h-section mt-3">{t.compare.title}</h2>
              <p className="lead mt-3">{t.compare.subtitle}</p>
            </Reveal>

            <Reveal className="mt-8">
              <div className="card overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-start">
                  <caption className="sr-only">{t.compare.title}</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="w-[38%] px-4 py-4 text-start text-[11px] font-semibold uppercase tracking-[0.12em] text-mute rtl:tracking-normal">
                        {t.compare.eyebrow}
                      </th>
                      {plans.map((p, i) => (
                        <th key={p} scope="col" className="px-3 py-3 align-bottom">
                          <button
                            type="button"
                            onClick={() => setPlan(i)}
                            aria-pressed={plan === i}
                            className={`w-full rounded-[10px] px-2 py-2 text-center transition-colors ${
                              plan === i ? 'bg-navy text-white' : 'text-navy hover:bg-sky'
                            }`}
                          >
                            <span className="block font-display text-[13.5px] font-bold">{p}</span>
                            {i === 1 && (
                              <span className={`mt-0.5 block text-[9px] font-medium ${plan === i ? 'text-sun' : 'text-navy2'}`}>
                                {t.compare.popular}
                              </span>
                            )}
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.label} className="trow">
                        <th scope="row" className="px-4 py-3 text-start text-[12.5px] font-medium">
                          {row.label}
                        </th>
                        {row.values.map((v, i) => (
                          <td
                            key={`${row.label}-${i}`}
                            className={`px-3 py-3 text-center ${plan === i ? 'bg-sky/70' : ''}`}
                          >
                            {cell(v)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="max-w-[60ch] text-[11px] text-mute">{t.compare.note}</p>
                <a href="#get" className="btn btn-navy !px-4 !py-2 text-[12.5px]">
                  {t.compare.cta}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Claims ---------- */}
        <section id="claims" className="scroll-mt-20 border-y border-line bg-white px-5 py-16 sm:py-20">
          <div className="mx-auto grid max-w-[1160px] gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <Reveal>
              <div className="overflow-hidden rounded-[16px] border border-line">
                <img src="/photos/claims.jpg" alt={t.claims.photoAlt} className="h-[320px] w-full object-cover" loading="lazy" />
              </div>
            </Reveal>
            <Reveal>
              <p className="label">{t.claims.eyebrow}</p>
              <h2 className="h-section mt-3">{t.claims.title}</h2>
              <p className="lead mt-3">{t.claims.subtitle}</p>
              <ol className="mt-6 space-y-4">
                {claims.map((s, i) => (
                  <li key={s.title} className="flex gap-3.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sun text-[11.5px] font-bold text-[#3a2a04]">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="h-card">{s.title}</h3>
                      <p className="body-text mt-1">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* ---------- Quote ---------- */}
        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-[1160px]">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[1fr_0.3fr] lg:items-center">
                <div>
                  <p className="label">{t.social.eyebrow}</p>
                  <h2 className="h-section mt-3 max-w-[20ch]">{t.social.title}</h2>
                  <blockquote className="mt-5 max-w-[56ch] text-[15.5px] leading-[1.72] text-ink/80">“{t.social.quote}”</blockquote>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src={`/photos/${t.social.avatar}`}
                    alt={t.social.avatarAlt}
                    className="h-12 w-12 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-[12.5px] font-semibold">{t.social.name}</p>
                    <p className="text-[11px] text-mute">{t.social.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="scroll-mt-20 border-t border-line bg-white/70 px-5 py-16 sm:py-20">
          <div className="mx-auto grid max-w-[1160px] gap-10 lg:grid-cols-[0.55fr_1.45fr]">
            <Reveal>
              <div className="lg:sticky lg:top-24">
                <p className="label">{t.faq.eyebrow}</p>
                <h2 className="h-section mt-3 max-w-[14ch]">{t.faq.title}</h2>
              </div>
            </Reveal>
            <Reveal>
              <div className="space-y-2.5">
                {faqs.map((item, i) => {
                  const open = faqOpen === i
                  return (
                    <div key={item.q} className={`rounded-[14px] border ${open ? 'border-navy/25 bg-white' : 'border-line bg-white/70'}`}>
                      <button
                        type="button"
                        onClick={() => setFaqOpen(open ? null : i)}
                        aria-expanded={open}
                        aria-controls={`faq-${i}`}
                        className="flex w-full items-start justify-between gap-6 px-4 py-3.5 text-start"
                      >
                        <span className="text-[13.8px] font-medium">{item.q}</span>
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[13px] leading-none ${
                            open ? 'bg-navy text-white' : 'bg-sky text-navy'
                          }`}
                        >
                          {open ? '−' : '+'}
                        </span>
                      </button>
                      {open && (
                        <p id={`faq-${i}`} className="body-text px-4 pb-4">
                          {item.a}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Final ---------- */}
        <section id="get" className="scroll-mt-20 px-5 pb-16">
          <div className="mx-auto max-w-[1160px]">
            <Reveal>
              <div className="relative overflow-hidden rounded-[18px] bg-navy px-6 py-10 text-white sm:px-10 sm:py-12">
                <img
                  src="/photos/cta.jpg"
                  alt={t.final.photoAlt}
                  className="absolute inset-0 h-full w-full object-cover opacity-20"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(100deg, #10314d 12%, rgba(16,49,77,0.94) 52%, rgba(26,68,103,0.6) 100%)' }}
                />
                <div className="relative grid gap-8 lg:grid-cols-[1fr_0.78fr] lg:items-center">
                  <div>
                    <h2 className="h-section max-w-[18ch] text-white">{t.final.title}</h2>
                    <p className="mt-3 max-w-[38ch] text-[14px] leading-relaxed text-white/70">{t.final.text}</p>
                    <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-sun rtl:tracking-normal">{t.final.note}</p>
                  </div>
                  <div className="rounded-[12px] bg-white p-5 text-ink">
                    {submitted ? (
                      <p role="status" className="flex items-start gap-2 text-[13.5px] font-medium">
                        <CheckCircle size={17} weight="fill" className="mt-0.5 shrink-0 text-navy" aria-hidden="true" />
                        {t.form.success}
                      </p>
                    ) : (
                      <form onSubmit={submit} noValidate>
                        <label htmlFor="f-name" className="label !text-[0.6rem]">
                          {t.form.name}
                        </label>
                        <input
                          id="f-name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value)
                            setErrors((p) => ({ ...p, name: undefined }))
                          }}
                          placeholder={t.form.namePlaceholder}
                          aria-invalid={!!errors.name}
                          className="mt-1.5 w-full rounded-[8px] border border-line bg-sky/50 px-3 py-2 text-[13.5px] outline-none focus:border-navy"
                        />
                        {errors.name && <p className="mt-1 text-[11.5px] text-[#a33a2a]">{errors.name}</p>}
                        <label htmlFor="f-email" className="label mt-3 block !text-[0.6rem]">
                          {t.form.email}
                        </label>
                        <input
                          id="f-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            setErrors((p) => ({ ...p, email: undefined }))
                          }}
                          placeholder={t.form.emailPlaceholder}
                          aria-invalid={!!errors.email}
                          className="mt-1.5 w-full rounded-[8px] border border-line bg-sky/50 px-3 py-2 text-[13.5px] outline-none focus:border-navy"
                        />
                        {errors.email && <p className="mt-1 text-[11.5px] text-[#a33a2a]">{errors.email}</p>}
                        <button type="submit" className="btn btn-navy mt-4 w-full">
                          {t.form.submit}
                          <ArrowRight size={14} weight="bold" aria-hidden="true" />
                        </button>
                        <p className="mt-2 text-[10.5px] text-mute">{t.form.privacyNote}</p>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-line bg-white/60 px-5 py-10">
        <div className="mx-auto max-w-[1160px]">
          <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
            <div className="max-w-[30ch]">
              <Logo />
              <p className="body-text mt-3">{t.footer.tagline}</p>
            </div>
            <div className="flex gap-12">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-mute rtl:tracking-normal">{t.footer.product}</p>
                <ul className="mt-2.5 space-y-1.5">
                  {navLinks.slice(0, 3).map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="text-[12.5px] text-mute transition-colors hover:text-navy">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-mute rtl:tracking-normal">{t.footer.company}</p>
                <ul className="mt-2.5 space-y-1.5">
                  {(['privacy', 'terms', 'cookies'] as const).map((k) => (
                    <li key={k}>
                      <button type="button" onClick={() => setLegal(k)} className="text-[12.5px] text-mute transition-colors hover:text-navy">
                        {t.footer[k]}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="text-[11px] text-mute">{t.footer.rights}</p>
            <a href="#top" className="flex items-center gap-1.5 text-[11.5px] text-mute transition-colors hover:text-navy">
              <ArrowUp size={12} aria-hidden="true" /> {t.misc.backTop}
            </a>
          </div>
        </div>
      </footer>

      {/* ---------- Cookie ---------- */}
      {cookie === null && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-[520px] flex-col gap-3 rounded-[14px] border border-line bg-white p-4 shadow-2xl sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-[12px] leading-relaxed text-mute">{t.cookie.text}</p>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => setCookieChoice('accepted')} className="btn btn-navy !px-3.5 !py-1.5 text-[12px]">
              {t.cookie.accept}
            </button>
            <button type="button" onClick={() => setCookieChoice('declined')} className="btn btn-outline !px-3.5 !py-1.5 text-[12px]">
              {t.cookie.decline}
            </button>
          </div>
        </div>
      )}

      {/* ---------- Legal ---------- */}
      {legal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 p-4"
          onClick={() => setLegal(null)}
        >
          <div className="w-full max-w-[460px] rounded-[14px] border border-line bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <h2 className="h-card">{t.footer[legal]}</h2>
              <button type="button" onClick={() => setLegal(null)} aria-label={t.nav.close} className="text-mute hover:text-ink">
                <X size={16} weight="bold" aria-hidden="true" />
              </button>
            </div>
            <p className="body-text mt-3">
              {legal === 'privacy' ? t.footer.privacyText : legal === 'terms' ? t.footer.termsText : t.footer.cookiesText}
            </p>
            <button type="button" onClick={() => setLegal(null)} className="btn btn-outline mt-5 w-full">
              {t.nav.close}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
