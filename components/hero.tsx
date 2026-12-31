import { Daylight } from './daylight';
import { profile } from '@/content/profile';

export function Hero() {
  return (
    <section className="hero wall" aria-labelledby="name">
      <div className="panel hero-frieze" aria-hidden="true" />
      <div className="panel hero-field">
        <h1 id="name">
          <span>{profile.givenName}</span> <span>{profile.familyName}</span>
        </h1>
        <p className="hero-role">
          {profile.role}, <br />
          {profile.phase}
        </p>
        <div className="hero-text">
          <p>{profile.introduction}</p>
          <p className="hero-actions">
            <a className="button" href={`mailto:${profile.email}`}>
              Email Mahmoud
            </a>
            <a href="#qualifications">See his certificates</a>
          </p>
        </div>
      </div>
      <Daylight />
      <div className="skirting" />
    </section>
  );
}
