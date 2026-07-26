import { Star, Quote } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CEO, Lumen Retail',
    rating: 5,
    quote:
      'NorthPeak rebuilt our storefront and organic traffic jumped 240% in four months. They feel like part of our team, not a vendor.',
  },
  {
    name: 'David Chen',
    role: 'Founder, Nimbus SaaS',
    rating: 5,
    quote:
      'The new landing page doubled our trial signups within weeks. Clean design, sharp strategy, and genuinely easy to work with.',
  },
  {
    name: 'Amara Okafor',
    role: 'Marketing Director, Vela Health',
    rating: 5,
    quote:
      'Their branding work gave our company a voice we finally feel proud of. Patient, thoughtful, and brilliantly executed.',
  },
];

export default function Testimonials() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={ref} className={`mx-auto max-w-2xl text-center reveal ${visible ? 'is-visible' : ''}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">Client love</p>
          <h2 id="testimonials-heading" className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Trusted by teams worldwide
          </h2>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              className={`glass relative flex flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/40 reveal ${visible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <Quote className="h-8 w-8 text-cyan-400/40" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-gray-200">
                "{t.quote}"
              </blockquote>

              <div
                className="mt-6 flex items-center gap-1"
                role="img"
                aria-label={`Rated ${t.rating} out of 5 stars`}
              >
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-cyan-400 text-cyan-400" aria-hidden="true" />
                ))}
              </div>

              <figcaption className="mt-4 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-gray-300">{t.role}</p>
              </figcaption>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
