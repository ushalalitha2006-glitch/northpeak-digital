import { lazy, Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';

const Services = lazy(() => import('@/components/Services'));
const WhyChooseUs = lazy(() => import('@/components/WhyChooseUs'));
const Testimonials = lazy(() => import('@/components/Testimonials'));
const Pricing = lazy(() => import('@/components/Pricing'));
const Contact = lazy(() => import('@/components/Contact'));
const Footer = lazy(() => import('@/components/Footer'));

function SectionFallback({ height = '60vh' }: { height?: string }) {
  return <div style={{ minHeight: height }} aria-hidden="true" />;
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <Services />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <WhyChooseUs />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Pricing />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={<SectionFallback height="20vh" />}>
        <Footer />
      </Suspense>
    </>
  );
}
