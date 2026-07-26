import { ArrowRight, FolderGit2 } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 -z-30 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950" />
      {/* Grid overlay */}
      <div className="absolute inset-0 -z-20 bg-grid" aria-hidden="true" />

      {/* Animated shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-cyan-500/30 blur-3xl animate-float-slow" />
        <div className="absolute right-[-6rem] top-40 h-96 w-96 rounded-full bg-ink-500/30 blur-3xl animate-float-slower" />
        <div className="absolute bottom-[-8rem] left-1/3 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl animate-pulse-soft" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-cyan-300 animate-fade-up">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Award-winning digital marketing studio
          </span>

          <h1
            id="hero-heading"
            className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white animate-fade-up sm:text-5xl md:text-6xl"
            style={{ animationDelay: '80ms' }}
          >
            We Build Digital Experiences That{' '}
            <span className="text-gradient">Drive Growth</span>
          </h1>

          <p
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-300 animate-fade-up sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            NorthPeak Digital blends strategy, design, and engineering to launch
            brands that perform — from conversion-first websites to full-funnel
            campaigns that scale.
          </p>

          <div
            className="mt-9 flex flex-col items-center justify-center gap-4 animate-fade-up sm:flex-row"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-400 px-7 py-3.5 text-sm font-semibold text-ink-950 transition-all hover:bg-cyan-300 hover:shadow-xl hover:shadow-cyan-400/30 sm:w-auto"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full glass px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10 sm:w-auto"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              View Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
