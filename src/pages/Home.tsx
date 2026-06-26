import { SEO } from '../components/SEO';
import { Hero } from '../sections/Hero';
import { Services } from '../sections/Services';
import { Achievements } from '../sections/Achievements';
import { Testimonials } from '../sections/Testimonials';
import { CTA } from '../sections/CTA';

export function Home() {
  return (
    <>
      <SEO
        title="We Build & Scale SaaS Products"
        description="Teczo Softwares is a focused technology execution company based in Mysuru, Karnataka. We engineer scalable SaaS platforms, custom AI automation, and headless commerce solutions."
        path="/"
      />
      <Hero />
      <Services />
      <Achievements />
      <Testimonials />
      <CTA />
    </>
  );
}
