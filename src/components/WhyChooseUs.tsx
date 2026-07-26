import { useEffect, useRef, useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

const stats = [
  { value: 120, suffix: '+', label: 'Projects Delivered' },
  { value: 50, suffix: '+', label: 'Happy Clients' },
  { value: 98, suffix: '%', label: 'Satisfaction Rate' },
  { value: 5, suffix: '+', label: 'Years Experience' },
];

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * end));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);

  return (
    <span ref={ref} aria-label={`${end}${suffix}`}>
      {count}
      {suffix}
    </span>
  );
}

export default function WhyChooseUs() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-ink-900/40 to-transparent" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={ref} className={`mx-auto max-w-2xl text-center reveal ${visible ? 'is-visible' : ''}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">Why choose us</p>
          <h2 id="why-heading" className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Numbers that speak for themselves
          </h2>
          <p className="mt-4 text-gray-300">
            We measure success by the outcomes we create for our partners — not just the work we ship.
          </p>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`glass rounded-2xl p-7 text-center transition-all duration-300 hover:border-cyan-400/40 reveal ${visible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <dd className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                <CountUp end={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-2 text-sm font-medium text-gray-300">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
