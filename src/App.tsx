import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import Nav from './components/Nav';
import Expertise from './components/Expertise';
import { profile, projects, experience, type Project } from './data/content';
import { techIconUrl } from './data/techIcons';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function SectionHead({ index, title, note }: { index: string; title: string; note?: string }) {
  return (
    <div className="mb-12 flex items-end justify-between gap-6 md:mb-16" data-reveal>
      <h2 className="display-section font-display font-extrabold text-white">{title}</h2>
      <div className="pb-2 text-right">
        <span className="font-mono text-xs text-signal">{index}</span>
        {note && <p className="mt-1 hidden max-w-[220px] text-sm text-muted md:block">{note}</p>}
      </div>
    </div>
  );
}

function ProjectGallery({ project, orderClass }: { project: Project; orderClass: string }) {
  const images = project.images ?? [];
  const [active, setActive] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const current = images[active];

  const goTo = (index: number) => {
    if (!images.length) return;
    const next = (index + images.length) % images.length;
    setActive(next);
    const strip = stripRef.current;
    const el = strip?.children[next] as HTMLElement | undefined;
    if (strip && el) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      strip.scrollTo({ left: el.offsetLeft - strip.offsetLeft - 12, behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  const arrowClass =
    'absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-white backdrop-blur transition hover:bg-ink lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100';

  return (
    <div className={`min-w-0 md:col-span-7 ${orderClass}`} data-reveal>
      <figure className="group relative overflow-hidden border border-line bg-coal" style={{ aspectRatio: project.galleryAspect ?? '16/10' }}>
        <img
          key={current.src} src={current.src} alt={current.alt}
          loading={active === 0 ? 'eager' : 'lazy'} decoding="async"
          className="h-full w-full object-cover" style={{ objectPosition: current.position ?? 'center' }}
        />
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => goTo(active - 1)} aria-label={`Previous screenshot of ${project.name}`} className={`${arrowClass} left-3`}>
              <ChevronLeft size={22} aria-hidden />
            </button>
            <button type="button" onClick={() => goTo(active + 1)} aria-label={`Next screenshot of ${project.name}`} className={`${arrowClass} right-3`}>
              <ChevronRight size={22} aria-hidden />
            </button>
            <span className="absolute bottom-4 left-4 bg-ink/85 px-2.5 py-1.5 font-mono text-[11px] text-silver" aria-hidden>
              {active + 1} / {images.length}
            </span>
          </>
        )}
        <span className="absolute bottom-4 right-4 bg-ink/85 px-3 py-1.5 font-mono text-[11px] text-signal">{project.status}</span>
      </figure>
      <figcaption className="mt-3" aria-label={`${project.name} screenshots`}>
        <div ref={stripRef} className="flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {images.map((img, i) => (
            <button
              key={img.src} type="button" onClick={() => goTo(i)}
              aria-pressed={i === active} aria-label={`Show screenshot ${i + 1}: ${img.alt}`}
              style={{ aspectRatio: project.galleryAspect ?? '16/10' }}
              className={`w-28 shrink-0 snap-start overflow-hidden border transition-opacity sm:w-32 ${i === active ? 'border-signal opacity-100' : 'border-line opacity-60 hover:opacity-100'}`}
            >
              <img src={img.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: img.position ?? 'center' }} />
            </button>
          ))}
        </div>
      </figcaption>
    </div>
  );
}

export default function App() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Cinematic hero entrance — masked lines rise, portrait settles, meta fades in.
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.hero-line-inner', { yPercent: 115, duration: 1.1, stagger: 0.12 })
        .from('.hero-portrait', { opacity: 0, x: 60, duration: 1.2 }, '-=0.8')
        .from('.hero-fade', { opacity: 0, y: 24, duration: 0.8, stagger: 0.08 }, '-=0.7')
        .from('.hero-trace-dot', { opacity: 0, duration: 0.4 }, '-=0.4');

      gsap.to('.hero-trace-dot', {
        x: () => window.innerWidth - 80, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut',
      });

      // Scroll reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          opacity: 0, y: 44, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });

      // Stats count-up when scrolled into view (skipped entirely for reduced-motion above)
      gsap.utils.toArray<HTMLElement>('.stat-value').forEach((el) => {
        const target = Number(el.dataset.target ?? 0);
        const suffix = el.dataset.suffix ?? '';
        const counter = { value: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(counter, {
          value: target, duration: 1.6, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => { el.textContent = `${Math.round(counter.value)}${suffix}`; },
          onComplete: () => { el.textContent = `${target}${suffix}`; },
        });
      });

      // Subtle parallax on project visuals + hero portrait
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.fromTo(el, { yPercent: -3 }, {
          yPercent: 3, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-signal focus:px-4 focus:py-2 focus:text-ink">
        Skip to work
      </a>
      <Nav />

      {/* ---------- HERO ---------- */}
      <section id="top" aria-label="Introduction" className="relative flex min-h-svh flex-col overflow-hidden">
        <div className="hero-portrait pointer-events-none absolute right-[-6%] top-16 aspect-square w-[62vw] max-w-[470px] overflow-hidden opacity-50 sm:opacity-70 md:right-[3%] md:top-24 md:w-[34vw] md:opacity-95">
          <img
            src="/profile.webp" alt="Portrait of Adrian"
            className="portrait h-full w-full [mask-image:linear-gradient(to_bottom,black_62%,transparent_96%)] object-contain object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent" />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-end px-5 pb-10 pt-28 md:px-10">
          <div className="hero-fade mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-2 text-silver">
              <span className="h-2 w-2 rounded-full bg-signal" aria-hidden />
              {profile.availability}
            </span>
            <span className="inline-flex items-center gap-1.5"><MapPin size={13} aria-hidden /> {profile.location}</span>
          </div>

          <h1 className="font-display font-black uppercase text-white">
            <span className="line-mask"><span className="line-inner hero-line-inner display-hero">Adrian</span></span>
          </h1>

          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
            <p className="hero-fade max-w-xl text-base leading-relaxed text-silver md:col-span-5 md:text-lg">
              {profile.philosophy}
            </p>
            <p className="hero-fade font-mono text-xs leading-loose text-muted md:col-span-3">
              FULL-STACK · IOT · DEVOPS
              <br />COMPUTER VISION · AI AUTOMATION
            </p>
            <div className="hero-fade flex flex-wrap gap-3 md:col-span-4 md:justify-end">
              <a href="#work" className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-signal">
                See the work <ArrowDown size={16} aria-hidden />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 border border-line px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-signal hover:text-signal">
                <Mail size={16} aria-hidden /> Contact
              </a>
            </div>
          </div>

          <div className="hero-fade mt-12 border-t border-line pt-5" aria-hidden>
            <div className="relative h-px bg-white/10">
              <span className="hero-trace-dot absolute -top-[3px] left-10 h-[7px] w-[7px] rounded-full bg-signal" />
            </div>
            <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-muted">
              <span>SCROLL</span>
              <span className="hidden sm:inline">SOFTWARE — INFRASTRUCTURE — INTELLIGENCE</span>
              <span>7.0731° N / 125.6123° E</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-[1500px] px-5 py-24 md:px-10 md:py-36">
        <p className="mb-8 font-mono text-xs text-signal" data-reveal>ABOUT</p>
        <h2 id="about-heading" className="display-section max-w-5xl font-display font-extrabold text-white" data-reveal>
          Engineering the intersection of software, infrastructure, and intelligence.
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <p className="text-base leading-relaxed text-silver md:col-span-5 md:text-lg" data-reveal>{profile.bio}</p>
          <p className="leading-relaxed text-muted md:col-span-5 md:col-start-7" data-reveal>
            Four-plus years across the whole stack: React and TypeScript interfaces, Python and PHP
            services, Linux servers on Proxmox, PLCs and sensors speaking MQTT and Modbus, and YOLO
            pipelines watching the physical world. The thread through all of it — systems that sense,
            think, and automate, ending in something an operator can actually use.
          </p>
        </div>
        <dl className="mt-16 grid border-t border-line sm:grid-cols-3" data-reveal>
          {profile.stats.map((s) => (
            <div key={s.label} className="border-b border-line py-8 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0">
              <dt className="order-2 mt-2 block text-sm text-muted">{s.label}</dt>
              <dd
                className="stat-value font-display text-6xl font-black text-white"
                data-target={parseInt(s.value, 10)} data-suffix={s.value.replace(/^\d+/, '')}
              >{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- WORK ---------- */}
      <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-[1500px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead index="01 / SELECTED WORK" title="Selected work" note="A 3D open-world, a Git analytics tool, a construction platform and a photography marketplace. Screenshots from each project; source on GitHub." />
        <span id="work-heading" className="sr-only">Selected work</span>

        <div className="space-y-24 md:space-y-36">
          {projects.map((p, i) => (
            <article key={p.id} aria-labelledby={`proj-${p.id}`} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
              <ProjectGallery project={p} orderClass={i % 2 ? 'md:order-2' : ''} />
              <div className={`min-w-0 md:col-span-5 ${i % 2 ? 'md:order-1' : ''}`} data-reveal>
                <p className="font-mono text-xs text-muted">
                  <span className="text-signal">{p.index}</span> — {p.category.toUpperCase()}
                </p>
                <h3 id={`proj-${p.id}`} className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white md:text-5xl">{p.name}</h3>
                <p className="mt-3 text-lg font-medium text-silver">{p.headline}</p>
                <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
                <div className="mt-6 space-y-4 border-t border-line pt-5 text-sm leading-relaxed">
                  <p><span className="font-mono text-[11px] text-signal">CHALLENGE&nbsp;&nbsp;</span><span className="text-silver">{p.challenge}</span></p>
                  <p><span className="font-mono text-[11px] text-signal">MY ROLE&nbsp;&nbsp;&nbsp;&nbsp;</span><span className="text-silver">{p.contribution}</span></p>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${p.name} technology stack`}>
                  {p.stack.map((t) => (
                    <li key={t} className="inline-flex items-center gap-1.5 border border-line px-3 py-1.5 font-mono text-[11px] text-muted">
                      {techIconUrl(t) && (
                        <img src={techIconUrl(t)} alt="" aria-hidden width={14} height={14} loading="lazy" decoding="async" className="h-3.5 w-3.5 shrink-0" />
                      )}
                      {t}
                    </li>
                  ))}
                </ul>
                {p.githubUrl && (
                  <a
                    href={p.githubUrl} target="_blank" rel="noreferrer"
                    aria-label={`${p.name} on GitHub (opens in new tab)`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-signal"
                  >
                    <Github size={16} aria-hidden /> View on GitHub <ArrowUpRight size={15} aria-hidden />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- EXPERTISE ---------- */}
      <section id="expertise" aria-labelledby="exp-heading" className="mx-auto max-w-[1500px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead index="02 / EXPERTISE" title="Engineering expertise" note="Five disciplines, one stack — from browser to bare metal to the factory floor." />
        <span id="exp-heading" className="sr-only">Engineering expertise</span>
        <div data-reveal><Expertise /></div>
      </section>

      {/* ---------- EXPERIENCE ---------- */}
      <section id="experience" aria-labelledby="exp2-heading" className="mx-auto max-w-[1500px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead index="03 / EXPERIENCE" title="Experience" />
        <span id="exp2-heading" className="sr-only">Experience</span>
        <ol className="relative border-l border-line pl-6 md:pl-10">
          {experience.map((r) => (
            <li key={r.title + r.period} className="relative pb-14 last:pb-0 md:grid md:grid-cols-12 md:gap-10" data-reveal>
              <span className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-signal md:-left-[45px]" aria-hidden />
              <p className="font-mono text-sm text-signal md:col-span-3">{r.period}</p>
              <div className="mt-2 md:col-span-6 md:mt-0">
                <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
                  {r.title}{r.org && <span className="text-muted"> — {r.org}</span>}
                </h3>
                <p className="mt-3 max-w-xl leading-relaxed text-muted">{r.description}</p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2 md:col-span-3 md:mt-1 md:justify-end" aria-label="Tags">
                {r.tags.map((t) => <li key={t} className="h-fit border border-line px-2.5 py-1 font-mono text-[11px] text-muted">{t}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden border-t border-line">
        <div className="mx-auto max-w-[1500px] px-5 py-28 md:px-10 md:py-40">
          <p className="mb-8 font-mono text-xs text-signal" data-reveal>04 / CONTACT</p>
          <h2 id="contact-heading" className="display-section max-w-5xl font-display font-extrabold text-white" data-reveal>
            Have an interesting problem to solve?
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted" data-reveal>
            A monitoring system that needs building, infrastructure that needs taming, or automation
            that should just work — {profile.firstName} is {profile.availability.toLowerCase()} from {profile.location}.
          </p>

          <div className="mt-14 grid border-t border-line md:grid-cols-3" data-reveal>
            <a href={`mailto:${profile.email}`} className="group border-b border-line py-7 md:border-b-0 md:border-r md:pr-8">
              <span className="flex items-center gap-2 font-mono text-[11px] text-muted"><Mail size={14} aria-hidden /> EMAIL</span>
              <span className="mt-3 flex items-center gap-2 break-all font-display text-xl font-bold text-white transition-colors group-hover:text-signal">
                {profile.email} <ArrowUpRight size={18} aria-hidden className="shrink-0" />
              </span>
            </a>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="group border-b border-line py-7 md:border-b-0 md:border-r md:px-8">
              <span className="flex items-center gap-2 font-mono text-[11px] text-muted"><Github size={14} aria-hidden /> GITHUB</span>
              <span className="mt-3 flex items-center gap-2 font-display text-xl font-bold text-white transition-colors group-hover:text-signal">
                @adrianglenn21 <ArrowUpRight size={18} aria-hidden />
              </span>
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="group py-7 md:pl-8">
              <span className="flex items-center gap-2 font-mono text-[11px] text-muted"><Linkedin size={14} aria-hidden /> LINKEDIN</span>
              <span className="mt-3 flex items-center gap-2 font-display text-xl font-bold text-white transition-colors group-hover:text-signal">
                Adrian <ArrowUpRight size={18} aria-hidden />
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 px-5 py-6 font-mono text-[11px] text-muted md:px-10">
          <span>© {new Date().getFullYear()} {profile.name.toUpperCase()}</span>
          <span>{profile.location.toUpperCase()}</span>
        </div>
      </footer>
    </div>
  );
}
