import { Mountain, Twitter, Linkedin, Github } from 'lucide-react';

const nav = [
  { href: '#services', label: 'Services' },
  { href: '#why', label: 'Why Us' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
];

const socials = [
  { Icon: Twitter, label: 'Twitter', href: '#' },
  { Icon: Linkedin, label: 'LinkedIn', href: '#' },
  { Icon: Github, label: 'GitHub', href: '#' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-950 py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a href="#home" className="flex items-center justify-center gap-2 text-lg font-bold font-display text-white md:justify-start">
              <Mountain className="h-6 w-6 text-cyan-400" aria-hidden="true" />
              <span>NorthPeak<span className="text-cyan-400">Digital</span></span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-gray-300">
              Building digital experiences that drive measurable growth.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-gray-300 transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <ul className="flex items-center gap-3">
            {socials.map(({ Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full glass text-gray-300 transition-all hover:bg-cyan-400 hover:text-ink-950"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-gray-400">
            Built for{' '}
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cyan-400 underline-offset-2 hover:underline"
            >
              Digital Heroes Training Task
            </a>
            {' · '}© {new Date().getFullYear()} NorthPeak Digital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
