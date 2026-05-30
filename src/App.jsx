import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  certifications,
  contactDetails,
  faqItems,
  galleryImages,
  navLinks,
  partnerLabels,
  projects,
  quickActions,
  stats,
  testimonials,
  trustMetrics,
} from './data';
import Loading from './Loading';
import Navbar from './components/Navbar';

function classNames(...values) {
  return values.filter(Boolean).join(' ');
}

function SectionHeading({ kicker, title, subtitle, align = 'left' }) {
  return (
    <div className={classNames('section-heading', align === 'center' && 'mx-auto text-center')}>
      <span className="section-kicker">{kicker}</span>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{subtitle}</p>
    </div>
  );
}

function ButtonLink({ href, children, variant = 'primary', className = '', external = false }) {
  const base =
    'focus-ring inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5';
  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-teal-500 to-coral-500 text-white shadow-premium hover:from-teal-600 hover:to-coral-600'
      : variant === 'secondary'
        ? 'border border-slate-300 bg-white text-slate-900 hover:border-teal-300 hover:text-teal-700'
        : 'bg-forest-50 text-forest-800 hover:bg-forest-100';

  return (
    <a href={href} className={classNames(base, styles, className)} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {children}
    </a>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-soft backdrop-blur-sm">
      <div className="text-3xl font-semibold tracking-tight text-forest-900">{value}</div>
      <div className="mt-1 text-sm leading-6 text-slate-600">{label}</div>
    </div>
  );
}

function ProjectCard({ project, index, reducedMotion }) {
  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft hover:scale-[1.01] hover:shadow-glow transition-transform duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest-900 backdrop-blur">
          {project.tag}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-slate-950">{project.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">{project.description}</p>
      </div>
    </motion.article>
  );
}

function TrustPill({ children }) {
  return <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">{children}</span>;
}

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <path d="M12 3 19 6v6c0 4.9-3.3 8.9-7 11-3.7-2.1-7-6.1-7-11V6l7-3Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="m9.2 11.5 1.9 1.9 3.8-4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Navbar moved to src/components/Navbar.jsx

export default function App() {
  const [open, setOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'InAmigos Foundation | Uniting Minds For Change';
  }, []);

  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setShowBackToTop(window.scrollY > 700);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Preload images (hero, gallery, projects)
    const images = [
      'https://inamigosfoundation.org.in/public/storage/gallery/1743051485.jpg',
      ...galleryImages,
      ...projects.map((p) => p.image),
    ];

    let loaded = 0;
    const total = images.length;

    if (total === 0) {
      setLoading(false);
      return;
    }

    const onProgress = () => {
      loaded += 1;
      setLoadingProgress((loaded / total) * 100);
      if (loaded >= total) {
        // small graceful delay for UX
        setTimeout(() => setLoading(false), 350);
      }
    };

    images.forEach((src) => {
      const img = new Image();
      img.src = src;
      if (img.complete) {
        onProgress();
      } else {
        img.onload = onProgress;
        img.onerror = onProgress;
      }
    });
  }, []);

  const heroMetrics = useMemo(
    () => [
      { value: 'Section 8', label: 'Registered non-profit' },
      { value: 'Founded 2020', label: 'Working from Chhattisgarh' },
      { value: 'Tax benefits', label: '80G & 12A support' },
    ],
    []
  );

  return (
    <div id="top" className="overflow-hidden">
      {loading ? <Loading progress={loadingProgress} /> : null}
      <div className="fixed left-0 top-0 z-[60] h-1 w-full bg-white/30">
        <div className="h-full bg-gradient-to-r from-gold via-forest-400 to-forest-900 transition-[width] duration-150" style={{ width: `${scrollProgress}%` }} />
      </div>
      <Navbar open={open} setOpen={setOpen} />

      <main>
        <section className="relative isolate overflow-hidden bg-hero-grid text-white">
          <div className="absolute inset-0 opacity-60">
            <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
          </div>

          <div className="section-shell relative grid items-center gap-12 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:py-24">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur">
                <IconShield /> Section 8, 80G, 12A, CSR-1, NITI Aayog, ISO 9001:2015
              </span>
              <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl gradient-text">
                Uniting minds for meaningful change.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/80 sm:text-xl">
                InAmigos Foundation is building a compassionate and empowered society through education, women empowerment, environmental sustainability, animal welfare, food distribution, and community development initiatives across India.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="https://rzp.io/l/kWQ87HP" variant="primary" external>
                  Donate Now <span className="ml-2"><IconArrow /></span>
                </ButtonLink>
                <ButtonLink href="#volunteer" variant="secondary">
                  Become A Volunteer
                </ButtonLink>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {heroMetrics.map((metric) => (
                  <div key={metric.label} className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                    <div className="text-2xl font-semibold text-white">{metric.value}</div>
                    <div className="mt-1 text-sm text-white/70">{metric.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="relative"
            >
              <div className="absolute -left-6 top-6 hidden h-24 w-24 rounded-3xl border border-white/20 bg-white/10 blur-sm lg:block" />
              <div className="absolute -right-8 bottom-10 hidden h-28 w-28 rounded-full border border-white/20 bg-white/10 blur-sm lg:block" />
              <div className="glass-panel relative overflow-hidden rounded-[2rem] p-4 shadow-glow sm:p-6">
                <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
                  <div className="overflow-hidden rounded-[1.75rem]">
                    <img
                      src="https://inamigosfoundation.org.in/public/storage/gallery/1743051485.jpg"
                      alt="InAmigos Foundation community activity"
                      className="h-full min-h-[320px] w-full object-cover"
                    />
                  </div>
                  <div className="grid gap-4">
                    <div className="rounded-[1.5rem] bg-forest-900 p-5 text-white shadow-lg">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Impact snapshot</p>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-1">
                        {trustMetrics.map((item) => (
                          <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                            <div className="text-2xl font-semibold">{item.value}</div>
                            <div className="mt-1 text-sm text-white/70">{item.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-[1.5rem] bg-white p-5 text-slate-900 shadow-lg">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-forest-700">Official presence</p>
                      <div className="mt-4 space-y-3 text-sm text-slate-600">
                        <p>Base: Chhattisgarh</p>
                        <p>Founder & CEO: Mr. Govind Shukla</p>
                        <p>Founded: 23 September 2020</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="bg-section-glow py-20 sm:py-24">
          <div className="section-shell grid gap-12 lg:grid-cols-[0.94fr_1.06fr] lg:items-center">
            <SectionHeading
              kicker="About"
              title="A premium, people-first NGO presence with clarity and trust built in."
              subtitle="InAmigos Foundation focuses on uplifting underprivileged communities through initiatives that are visible, measurable, and easy to support. The new structure keeps the original mission intact while elevating the experience with stronger hierarchy, cleaner spacing, and modern storytelling."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                {
                  title: 'Compassion with structure',
                  text: 'Every initiative is framed as a clear pathway for support, volunteering, and social participation.',
                },
                {
                  title: 'Built for trust',
                  text: 'Certifications, impact stats, and community reach are surfaced early to reduce friction and improve confidence.',
                },
                {
                  title: 'Designed for engagement',
                  text: 'The donation, volunteer, and contact sections are placed as conversion-friendly touchpoints throughout the page.',
                },
                {
                  title: 'Mobile-first and accessible',
                  text: 'High-contrast color usage, keyboard focus states, responsive grids, and semantic sections help all users navigate easily.',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-soft">
                  <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="py-20 sm:py-24">
          <div className="section-shell">
            <SectionHeading
              kicker="Projects"
              title="Six focused initiatives, each presented with stronger visual identity."
              subtitle="The projects remain exactly aligned to the foundation’s mission, but the layout now makes each program easier to scan, trust, and share."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} reducedMotion={reducedMotion} />
              ))}
            </div>
          </div>
        </section>

        <section id="impact" className="bg-forest-900 py-20 text-white sm:py-24">
          <div className="section-shell">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <SectionHeading
                kicker="Impact"
                title="Clear proof of scale, reach, and consistency."
                subtitle="Impact metrics are surfaced as a trust layer, giving donors and volunteers a quick understanding of the foundation’s reach and momentum."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur">
                    <div className="text-4xl font-semibold tracking-tight text-white">{stat.value}</div>
                    <div className="mt-2 text-sm leading-6 text-white/75">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="trust" className="py-20 sm:py-24">
          <div className="section-shell">
            <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
              <div>
                <SectionHeading
                  kicker="Trust"
                  title="Strong legitimacy signals, shown early and without clutter."
                  subtitle="Certification details, community reach, and public-facing proof points help the foundation feel credible, transparent, and ready for action."
                />

                <div className="mt-8 flex flex-wrap gap-3">
                  {certifications.map((item) => (
                    <TrustPill key={item}>{item}</TrustPill>
                  ))}
                </div>

                <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-2xl font-semibold text-slate-950">Community partners and supporters</h3>
                    <span className="hidden rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-forest-700 sm:inline-flex">
                      Trusted network
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {partnerLabels.map((label) => (
                      <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-700">
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <SectionHeading
                  kicker="Voices"
                  title="Support feels more tangible when the experience is human."
                  subtitle="These short reflections mirror the kind of confidence-building feedback NGOs need to surface on a modern homepage."
                />
                <div className="mt-8 grid gap-4">
                  {testimonials.map((item) => (
                    <div key={item.role} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-soft">
                      <p className="text-base leading-7 text-slate-700">“{item.quote}”</p>
                      <div className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-forest-700">{item.role}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="bg-white py-20 sm:py-24">
          <div className="section-shell grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <SectionHeading
              kicker="FAQ"
              title="Helpful answers that reduce hesitation and keep support moving."
              subtitle="This section is a practical conversion layer for first-time visitors who need quick clarity before donating, volunteering, or reaching out."
            />

            <div className="grid gap-4">
              {faqItems.map((item, index) => {
                const isOpen = expandedFaq === index;

                return (
                  <button
                    key={item.question}
                    type="button"
                    className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 text-left shadow-soft transition hover:border-forest-200"
                    onClick={() => setExpandedFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <h3 className="text-lg font-semibold text-slate-950">{item.question}</h3>
                      <span className="text-forest-700">{isOpen ? '−' : '+'}</span>
                    </div>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.p
                          initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                          animate={reducedMotion ? undefined : { opacity: 1, height: 'auto' }}
                          exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                          className="mt-4 overflow-hidden text-sm leading-7 text-slate-600"
                        >
                          {item.answer}
                        </motion.p>
                      ) : null}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="volunteer" className="py-20 sm:py-24">
          <div className="section-shell grid gap-8 lg:grid-cols-[1fr_0.92fr] lg:items-stretch">
            <div className="rounded-[2rem] bg-forest-900 p-8 text-white shadow-glow sm:p-10">
              <span className="section-kicker border-white/10 bg-white/10 text-white">Volunteer</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Turn intent into field action.</h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/80">
                The volunteer section now works as a high-conversion entry point, pairing emotional motivation with a clear process and a direct application link.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  'Sign up through the volunteer form',
                  'Choose a cause or activity stream',
                  'Join campaigns, drives, and events',
                ].map((step, index) => (
                  <div key={step} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <div className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Step {index + 1}</div>
                    <p className="mt-3 text-sm leading-7 text-white/85">{step}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="https://forms.gle/AB4c1hLaDDmtrKGU7" external>
                  Apply to Volunteer
                </ButtonLink>
                <ButtonLink href="https://inamigosfoundation.org.in/became-volunteer" variant="secondary" external>
                  Learn More
                </ButtonLink>
              </div>
            </div>

            <div className="grid gap-4">
              {quickActions.map((action) => (
                <a
                  key={action.title}
                  href={action.href}
                  className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-forest-200"
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="flex items-center justify-between gap-6">
                    <div>
                      <h3 className="text-2xl font-semibold text-slate-950">{action.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">{action.description}</p>
                    </div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-800 transition group-hover:bg-forest-900 group-hover:text-white">
                      <IconArrow />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="donate" className="bg-sand/60 py-20 sm:py-24">
          <div className="section-shell grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
            <div>
              <SectionHeading
                kicker="Donate"
                title="A calmer, more trustworthy donation experience."
                subtitle="The redesign makes support options easy to understand, showing the causes donors are helping while keeping the primary action direct and visible."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: 'One-time support',
                    text: 'Quickly contribute to food, education, women empowerment, animal welfare, or sustainability drives.',
                  },
                  {
                    title: 'Monthly giving',
                    text: 'Create predictable impact that helps the foundation plan recurring community programs with confidence.',
                  },
                  {
                    title: 'Sponsor a drive',
                    text: 'Back a specific outreach activity such as plantation, meal distribution, or learning support.',
                  },
                  {
                    title: 'Transparent outcomes',
                    text: 'Support is framed around measurable reach, public certifications, and clear community benefits.',
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-soft">
                    <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-forest-900 p-8 text-white shadow-glow sm:p-10">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/60">Donate securely</p>
                  <h3 className="mt-3 text-3xl font-semibold">Support the mission in one tap.</h3>
                </div>
                <div className="rounded-3xl bg-white/10 px-4 py-3 text-right">
                  <div className="text-2xl font-semibold">80G</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-white/60">Tax benefit</div>
                </div>
              </div>

              <div className="mt-8 space-y-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                <div className="flex items-center justify-between text-sm text-white/75">
                  <span>Donation gateway</span>
                  <span>Razorpay</span>
                </div>
                <div className="flex items-center justify-between text-sm text-white/75">
                  <span>Volunteer signup</span>
                  <span>Google Form</span>
                </div>
                <div className="flex items-center justify-between text-sm text-white/75">
                  <span>Direct support</span>
                  <span>{contactDetails.support}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="https://rzp.io/l/kWQ87HP" external>
                  Donate Now
                </ButtonLink>
                <ButtonLink href="#contact" variant="secondary">
                  Contact Team
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="py-20 sm:py-24">
          <div className="section-shell">
            <SectionHeading
              kicker="Gallery"
              title="A more editorial gallery layout that adds energy without visual noise."
              subtitle="The gallery now works as a grid of strong, confident visual moments that support the story of community outreach and volunteer-driven impact."
            />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {galleryImages.map((image, index) => (
                <motion.figure
                  key={image}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.05 }}
                  className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-soft"
                >
                  <img src={image} alt={`InAmigos Foundation gallery ${index + 1}`} loading="lazy" className="h-72 w-full object-cover transition duration-700 group-hover:scale-105" />
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-forest-900 py-20 text-white sm:py-24">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <SectionHeading
                kicker="Contact"
                title="Clear contact structure for donors, volunteers, and collaborators."
                subtitle="This section surfaces the real contact details from the official foundation site while adding a clean, modern layout that encourages action."
              />
              <div className="mt-8 space-y-4">
                <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                  <div className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Email</div>
                  <a className="mt-3 block text-lg font-semibold text-white focus-ring rounded-lg" href={`mailto:${contactDetails.support}`}>
                    {contactDetails.support}
                  </a>
                  <a className="mt-2 block text-sm text-white/70 focus-ring rounded-lg" href={`mailto:${contactDetails.email}`}>
                    {contactDetails.email}
                  </a>
                </div>
                <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                  <div className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Phone</div>
                  <a className="mt-3 block text-lg font-semibold text-white focus-ring rounded-lg" href="tel:+916267309902">
                    {contactDetails.phone}
                  </a>
                </div>
                <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
                  <div className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">Address</div>
                  <p className="mt-3 text-sm leading-7 text-white/80">{contactDetails.address}</p>
                </div>
              </div>
            </div>

            <form
              className="rounded-[2rem] bg-white p-6 text-slate-900 shadow-glow sm:p-8"
              onSubmit={(event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                const name = String(formData.get('name') || '');
                const email = String(formData.get('email') || '');
                const message = String(formData.get('message') || '');
                const subject = encodeURIComponent(`Website enquiry from ${name || 'a visitor'}`);
                const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
                window.location.href = `mailto:${contactDetails.support}?subject=${subject}&body=${body}`;
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Name</span>
                  <input name="name" required className="mt-2 w-full rounded-2xl border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-forest-500 focus:ring-forest-500" placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700">Email</span>
                  <input name="email" type="email" required className="mt-2 w-full rounded-2xl border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-forest-500 focus:ring-forest-500" placeholder="you@example.com" />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="text-sm font-semibold text-slate-700">Message</span>
                <textarea name="message" rows={6} required className="mt-2 w-full rounded-3xl border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-forest-500 focus:ring-forest-500" placeholder="Tell us how you would like to support the foundation." />
              </label>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button type="submit" className="focus-ring inline-flex items-center justify-center rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-white shadow-premium transition hover:bg-forest-800">
                  Send Enquiry
                </button>
                <ButtonLink href="https://inamigosfoundation.org.in/" variant="secondary" external>
                  Official Website
                </ButtonLink>
              </div>
            </form>
          </div>
        </section>
      </main>

      <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 sm:bottom-6">
        <div className="glass-panel flex items-center justify-between gap-3 rounded-full px-4 py-3 shadow-glow sm:px-5">
          <div className="hidden items-center gap-3 sm:flex">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest-900 text-white">IA</span>
            <div>
              <p className="text-sm font-semibold text-slate-950">Ready to take action?</p>
              <p className="text-xs text-slate-500">Donate, volunteer, or get in touch</p>
            </div>
          </div>
          <div className="flex flex-1 flex-wrap items-center justify-end gap-2 sm:flex-none">
            <ButtonLink href="#volunteer" variant="secondary" className="px-4 py-2 text-xs sm:text-sm">
              Volunteer
            </ButtonLink>
            <ButtonLink href="https://rzp.io/l/kWQ87HP" external className="px-4 py-2 text-xs sm:text-sm">
              Donate
            </ButtonLink>
          </div>
        </div>
      </div>

      {showBackToTop ? (
        <motion.a
          href="#top"
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          className="focus-ring fixed bottom-24 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest-900 text-white shadow-premium sm:bottom-28 sm:right-6"
          aria-label="Back to top"
        >
          ↑
        </motion.a>
      ) : null}

      <footer className="border-t border-slate-200 bg-slate-950 py-14 text-white">
        <div className="section-shell grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sm font-bold text-forest-900">IA</span>
              <div>
                <div className="text-lg font-semibold">InAmigos Foundation</div>
                <div className="text-sm text-white/65">Uniting minds for change</div>
              </div>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/65">
              A modern, emotionally engaging NGO homepage designed to improve clarity, accessibility, trust, and donation conversion while preserving the foundation’s original mission and content.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">Quick Links</h3>
            <div className="mt-4 grid gap-3 text-sm text-white/75">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="focus-ring rounded-lg hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">Contact</h3>
            <div className="mt-4 space-y-3 text-sm text-white/75">
              <p>{contactDetails.address}</p>
              <a className="block focus-ring rounded-lg hover:text-white" href={`mailto:${contactDetails.support}`}>
                {contactDetails.support}
              </a>
              <a className="block focus-ring rounded-lg hover:text-white" href={`tel:${contactDetails.phone.replace(/\s+/g, '')}`}>
                {contactDetails.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="section-shell mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 InAmigos Foundation | Uniting Minds For Change</p>
          <a href="https://inamigosfoundation.org.in/" target="_blank" rel="noreferrer" className="focus-ring rounded-lg hover:text-white">
            Official Website
          </a>
        </div>
      </footer>
    </div>
  );
}