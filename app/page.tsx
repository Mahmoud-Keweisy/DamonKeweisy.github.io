import { Contact } from '@/components/contact';
import { Education } from '@/components/education';
import { Experience } from '@/components/experience';
import { Hero } from '@/components/hero';
import { Introduction } from '@/components/introduction';
import { Lessons } from '@/components/lessons';
import { Method } from '@/components/method';
import { Qualifications } from '@/components/qualifications';
import { SiteHeader } from '@/components/site-header';
import { StructuredData } from '@/components/structured-data';
import { Viewer } from '@/components/viewer';

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        <Qualifications />
        <section id="teaching" className="desk" aria-labelledby="teaching-title">
          <Introduction />
          <Method />
          <Lessons />
        </section>
        <Education />
      </main>
      <Contact />
      <Viewer />
      <StructuredData />
    </>
  );
}
