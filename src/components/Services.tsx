import { Code2, Palette, Search, Megaphone, Sparkles, Cloud } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Lightning-fast, accessible websites built with modern frameworks and clean, scalable code.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'Human-centered interfaces that balance beauty with usability to convert visitors into customers.',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    desc: 'Technical and content SEO that grows organic traffic and keeps you ranking on page one.',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    desc: 'Full-funnel campaigns across paid, social, and email that deliver measurable ROI.',
  },
  {
    icon: Sparkles,
    title: 'Branding',
    desc: 'Distinctive identities — logo, voice, and visual system — that make your brand unforgettable.',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    desc: 'Scalable, secure cloud infrastructure and DevOps automation tailored to your stack.',
  },
];

export default function Services() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={ref} className={`mx-auto max-w-2xl text-center reveal ${visible ? 'is-visible' : ''}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">What we do</p>
          <h2 id="services-heading" className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Services engineered for growth
          </h2>
          <p className="mt-4 text-gray-300">
            A complete toolkit to design, build, and scale your digital presence — all under one roof.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <li
                key={s.title}
                className={`group glass rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-cyan-500/10 reveal ${visible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 ring-1 ring-cyan-400/20 transition-all group-hover:bg-cyan-400 group-hover:text-ink-950">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{s.desc}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
