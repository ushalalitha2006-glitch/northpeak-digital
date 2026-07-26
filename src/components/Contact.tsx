import { useState, type FormEvent } from 'react';
import { Mail, User, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

type Errors = { name?: string; email?: string; message?: string };
type Touched = { name: boolean; email: boolean; message: boolean };

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState<Touched>({ name: false, email: false, message: false });
  const [submitted, setSubmitted] = useState(false);

  function validate(v: typeof values): Errors {
    const e: Errors = {};
    if (!v.name.trim()) e.name = 'Please enter your name.';
    if (!v.email.trim()) e.email = 'Please enter your email.';
    else if (!emailRe.test(v.email)) e.email = 'Please enter a valid email address.';
    if (!v.message.trim()) e.message = 'Please enter a message.';
    return e;
  }

  const errors = validate(values);

  function handleChange(field: keyof typeof values, val: string) {
    setValues((p) => ({ ...p, [field]: val }));
  }
  function handleBlur(field: keyof typeof values) {
    setTouched((p) => ({ ...p, [field]: true }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length === 0) {
      setSubmitted(true);
      setValues({ name: '', email: '', message: '' });
      setTouched({ name: false, email: false, message: false });
    }
  }

  const fieldClass = (hasError: boolean, isTouched: boolean) =>
    `w-full rounded-xl border bg-ink-900/60 px-4 py-3 pl-11 text-sm text-white placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400/60 ${
      hasError && isTouched ? 'border-red-500/60' : 'border-white/10'
    }`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={ref} className={`mx-auto max-w-2xl text-center reveal ${visible ? 'is-visible' : ''}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">Get in touch</p>
          <h2 id="contact-heading" className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Let's build something great
          </h2>
          <p className="mt-4 text-gray-300">
            Tell us about your project and we'll get back to you within one business day.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          {submitted ? (
            <div
              role="status"
              className="glass-strong flex flex-col items-center rounded-2xl p-10 text-center"
            >
              <CheckCircle2 className="h-12 w-12 text-cyan-400" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-white">Message sent!</h3>
              <p className="mt-2 text-sm text-gray-300">
                Thanks for reaching out. We'll be in touch shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full glass px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="glass-strong rounded-2xl p-6 sm:p-8"
              aria-label="Contact form"
            >
              <div className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-200">
                    Name <span className="text-cyan-400" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      className={fieldClass(!!errors.name, touched.name)}
                      placeholder="Jane Doe"
                      aria-invalid={!!errors.name && touched.name}
                      aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
                    />
                  </div>
                  {errors.name && touched.name && (
                    <p id="name-error" className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-200">
                    Email <span className="text-cyan-400" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      className={fieldClass(!!errors.email, touched.email)}
                      placeholder="jane@company.com"
                      aria-invalid={!!errors.email && touched.email}
                      aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
                    />
                  </div>
                  {errors.email && touched.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-gray-200">
                    Message <span className="text-cyan-400" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" aria-hidden="true" />
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      className={`${fieldClass(!!errors.message, touched.message)} resize-none`}
                      placeholder="Tell us about your project..."
                      aria-invalid={!!errors.message && touched.message}
                      aria-describedby={errors.message && touched.message ? 'message-error' : undefined}
                    />
                  </div>
                  {errors.message && touched.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-ink-950 transition-all hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/30"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
