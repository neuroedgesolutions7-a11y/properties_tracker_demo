import { Link } from 'react-router-dom'

import AnimatedCounter from '../components/AnimatedCounter.jsx'
import CTASection from '../components/CTASection.jsx'
import FeaturedCarousel from '../components/FeaturedCarousel.jsx'
import PageShell from '../components/PageShell.jsx'
import TestimonialCard from '../components/TestimonialCard.jsx'
import properties from '../data/properties.js'
import testimonials from '../data/testimonials.js'
import Reveal from '../components/motion/Reveal.jsx'
import Stagger, { StaggerItem } from '../components/motion/Stagger.jsx'

export default function Home() {
  return (
    <PageShell>
      <section className="pt-14 md:pt-20">
        <Reveal>
          <div className="glass rounded-3xl overflow-hidden relative">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div
              className="absolute inset-0 block dark:hidden"
              style={{
                backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.88) 70%, rgba(255,255,255,0.94) 100%)',
              }}
            />
            <div
              className="absolute inset-0 hidden dark:block"
              style={{
                backgroundImage: 'linear-gradient(180deg, rgba(17,24,39,0.25) 0%, rgba(17,24,39,0.86) 100%)',
              }}
            />
            <div
              className="absolute inset-0 block dark:hidden"
              style={{
                backgroundImage:
                  'radial-gradient(760px 280px at 18% 10%, rgba(245,158,11,0.18), transparent 60%), radial-gradient(900px 320px at 92% 18%, rgba(16,185,129,0.14), transparent 55%)',
              }}
            />
            <div
              className="absolute inset-0 hidden dark:block"
              style={{
                backgroundImage:
                  'radial-gradient(700px 260px at 18% 12%, rgba(245,158,11,0.22), transparent 60%), radial-gradient(900px 320px at 90% 20%, rgba(16,185,129,0.22), transparent 55%)',
              }}
            />

            <div className="relative p-8 md:p-12">
              <p className="text-slate-600 dark:text-white/70 text-sm font-semibold">
                Buy • Sell • Rent • Invest
              </p>
              <h1 className="mt-3 text-3xl md:text-6xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Find the Best Property Deals in Your City
              </h1>
              <p className="mt-4 max-w-2xl text-slate-600 dark:text-white/70">
                Buy, Sell, Rent or Invest with ease. We make your property deals simple and fast.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/properties"
                  className="inline-flex items-center justify-center rounded-2xl bg-brand-accent px-6 py-3 text-sm font-semibold text-slate-900 shadow-soft hover:brightness-110"
                >
                  Explore Deals
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-900/10 bg-white/60 px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-white/80 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                >
                  Contact Now
                </Link>
              </div>

              <Stagger className="mt-10 grid gap-4 sm:grid-cols-3">
                <StaggerItem>
                  <AnimatedCounter label="Premium Properties" value={120} suffix="+" />
                </StaggerItem>
                <StaggerItem>
                  <AnimatedCounter label="Happy Clients" value={650} suffix="+" />
                </StaggerItem>
                <StaggerItem>
                  <AnimatedCounter label="Hyderabad Locations" value={25} suffix="+" />
                </StaggerItem>
              </Stagger>
            </div>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <FeaturedCarousel properties={properties} />
      </Reveal>

      <section className="mt-16">
        <Reveal>
          <div className="text-xs font-semibold text-slate-600 dark:text-white/70">Services</div>
          <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Close your deal faster — with confidence
          </h2>
        </Reveal>
        <Stagger className="mt-6 grid gap-4 md:grid-cols-3">
          <StaggerItem>
            <div className="glass rounded-3xl p-7">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">Buy</div>
              <p className="mt-3 text-sm text-slate-600 dark:text-white/70">
                Deal-focused listings with clear pricing and key highlights so you can shortlist in minutes.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="glass rounded-3xl p-7">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">Sell</div>
              <p className="mt-3 text-sm text-slate-600 dark:text-white/70">
                End-to-end assistance to position your property, attract serious buyers, and close faster.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="glass rounded-3xl p-7">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">Rent / Invest</div>
              <p className="mt-3 text-sm text-slate-600 dark:text-white/70">
                Find high-quality rentals or investment opportunities — connect instantly via call or WhatsApp.
              </p>
            </div>
          </StaggerItem>
        </Stagger>
      </section>

      <section className="mt-16">
        <Reveal>
          <div className="text-xs font-semibold text-slate-600 dark:text-white/70">Testimonials</div>
          <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Loved by Hyderabad clients
          </h2>
        </Reveal>
        <Stagger className="mt-6 grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <TestimonialCard testimonial={t} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <Reveal>
        <CTASection />
      </Reveal>
    </PageShell>
  )
}
