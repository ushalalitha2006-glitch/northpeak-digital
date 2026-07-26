import { Check } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const plans = [
  {
    name: 'Starter',
    price: 49,
    blurb: 'Perfect for small businesses getting online.',
    features: ['1 landing page', 'Basic SEO setup', 'Email support', '2 revisions'],
    featured: false,
  },
  {
    name: 'Professional',
    price: 149,
    blurb: 'For growing brands that need a full presence.',
    features: ['Up to 6 pages', 'Advanced SEO & analytics', 'Priority support', 'Unlimited revisions', 'Brand kit included'],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 399,
    blurb: 'Scalable solution for established teams.',
    features: ['Unlimited pages', 'Dedicated account manager', '24/7 priority support', 'Custom integrations', 'Monthly strategy calls'],
    featured: false,
  },
];

export default function Pricing() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={ref} className={`mx-auto max-w-2xl text-center reveal ${visible ? 'is-visible' : ''}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">Pricing</p>
          <h2 id="pricing-heading" className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Simple, transparent plans
          </h2>
          <p className="mt-4 text-gray-300">
            Choose the plan that fits your stage. Upgrade, downgrade, or cancel anytime.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((p, i) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl p-7 transition-all duration-300 reveal ${visible ? 'is-visible' : ''} ${
                p.featured
                  ? 'glass-strong border-cyan-400/50 ring-1 ring-cyan-400/40 md:-translate-y-3 md:scale-[1.03]'
                  : 'glass hover:-translate-y-1.5 hover:border-cyan-400/40'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-cyan-400 px-3 py-1 text-xs font-bold text-ink-950">
                  Most Popular
                </span>
              )}

              <h3 className="text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-gray-300">{p.blurb}</p>

              <p className="mt-5 flex items-end gap-1">
                <span className="font-display text-4xl font-extrabold text-white">${p.price}</span>
                <span className="mb-1 text-sm text-gray-300">/mo</span>
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-7 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                  p.featured
                    ? 'bg-cyan-400 text-ink-950 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/30'
                    : 'glass text-white hover:bg-white/10'
                }`}
              >
                Choose {p.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
