import { CertificateGallery } from '@/components/certificate-gallery';
import {
  ApproachSection,
  ExperienceSection,
  PracticeSection,
  ProfileSection,
  QualificationsSection,
  SampleLessonsSection,
} from '@/components/editorial-sections';
import { IntroductionStage } from '@/components/introduction-stage';
import { SiteHeader } from '@/components/site-header';
import { introductionMedia } from '@/content/media';
import { profile } from '@/content/profile';

export default function HomePage() {
  const [givenName, ...familyNameParts] = profile.name.split(' ');
  const familyName = familyNameParts.join(' ');
  const focusLine = profile.professionalFocus.replaceAll(' | ', ' · ');

  return (
    <div className="site-frame" id="top">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="site-shell hero" aria-labelledby="hero-title">
          <p className="hero__index">
            <strong>{profile.role}</strong>
            {profile.location.label}
          </p>

          <div className="hero__title-wrap">
            <p className="hero__role">{focusLine}</p>
            <h1 className="hero__title" id="hero-title">
              {givenName} <span>{familyName}</span>
            </h1>
          </div>

          <p className="hero__summary">{profile.introduction}</p>
          <div className="hero__actions">
            <a className="text-link" href="#introduction">
              {introductionMedia.videoSrc ? 'Watch Introduction' : 'Meet Damon'}
            </a>
            <a className="text-link" href="#experience">
              View Experience
            </a>
          </div>
        </section>

        <ProfileSection />
        <ExperienceSection />
        <ApproachSection />
        <PracticeSection />
        <SampleLessonsSection />
        <QualificationsSection />

        <section
          className="section certificates-section"
          id="certificates"
          aria-labelledby="certificates-title"
        >
          <div className="site-shell section-grid">
            <p className="section-kicker">07 · Certificate gallery</p>
            <h2 className="section-heading" id="certificates-title">
              Original documents. Visible evidence.
            </h2>
            <p className="section-intro">
              Each original PDF is rendered in the page. Embedded verification links remain
              interactive, with explicit routes to the issued document and credential source.
            </p>
            <CertificateGallery />
          </div>
        </section>

        <section
          className="section introduction-section"
          id="introduction"
          aria-labelledby="introduction-title"
        >
          <div className="site-shell section-grid">
            <p className="section-kicker">08 · Meet Damon</p>
            <h2 className="section-heading" id="introduction-title">
              A personal introduction.
            </h2>
            <p className="section-intro">
              The final word is direct: a concise introduction and reliable ways to continue the
              conversation.
            </p>
            <IntroductionStage media={introductionMedia} />
          </div>
        </section>
      </main>

      <footer className="site-shell site-footer">
        <span>
          {profile.name} · {profile.role}
        </span>
        <span>
          {profile.location.label} · {profile.professionalFocus.split(' | ')[0]}
        </span>
      </footer>
    </div>
  );
}
