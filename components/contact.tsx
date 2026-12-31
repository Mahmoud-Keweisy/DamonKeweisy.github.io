import { Daylight } from './daylight';
import { profile } from '@/content/profile';

export function Contact() {
  return (
    <footer id="contact" className="wall contact">
      <Daylight />
      <div className="page">
        <section className="card" aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
          <p>{profile.availability}</p>
          <address>
            <a className="card-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a>
            <span>
              {profile.city}, {profile.country}
            </span>
            <a href={profile.linkedIn} rel="noreferrer">
              Mahmoud on LinkedIn
            </a>
          </address>
          <p>{profile.references}</p>
        </section>
        <p className="colophon">
          <button type="button" data-print="" hidden>
            Print a one-page profile
          </button>
          <a href="#main">Back to top</a>
        </p>
      </div>
    </footer>
  );
}
