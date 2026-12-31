import { film } from '@/content/film';
import { profile } from '@/content/profile';
import { asset } from '@/content/site';

/**
 * His opening sentence is set on the wall and his room emerges beside it. When the film plays,
 * each word lights as he says it (client/film.ts). Without scripts the browser's own controls
 * and the transcript do the job.
 */
export function Introduction() {
  const [opening] = film.lines;
  // Room for the longest line is kept from the start, so nothing moves when the film begins.
  const longest = film.lines.reduce((a, b) => (b.text.length > a.text.length ? b : a)).text;
  if (!film.approved)
    return (
      <figure className="page statement">
        <blockquote>
          <p>{opening.text}</p>
        </blockquote>
        <figcaption>{profile.name}</figcaption>
      </figure>
    );
  const label = 'Mahmoud introduces himself';
  const files = (
    <>
      <source src={asset(film.video)} type="video/mp4" />
      <track kind="captions" srcLang="en-GB" label="English" src={asset(film.captions)} />
    </>
  );
  return (
    <figure className="film" data-film="">
      <div className="film-picture" data-picture="">
        <picture>
          <source
            type="image/avif"
            srcSet={[640, film.width]
              .map((w) => `${asset(`${film.still}-${w}.avif`)} ${w}w`)
              .join(', ')}
            sizes="(min-width: 60rem) 80vw, 160vw"
          />
          <img
            src={asset(`${film.still}.jpg`)}
            width={film.width}
            height={film.height}
            alt={film.alt}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <video
          playsInline
          preload="none"
          width={film.width}
          height={film.height}
          aria-label={label}
        >
          {files}
        </video>
        {/* Browsers skip this when scripts run, so its picture is not fetched twice. */}
        <noscript>
          <video
            controls
            playsInline
            preload="none"
            poster={asset(`${film.still}.jpg`)}
            aria-label={label}
          >
            {files}
          </video>
        </noscript>
      </div>
      <div className="page">
        <div className="film-side">
          <blockquote className="film-words" data-words="" data-longest={longest}>
            <p>{opening.text}</p>
          </blockquote>
          <div className="film-controls" data-controls="" hidden>
            <button className="button" type="button" data-play="">
              Play the introduction
            </button>
            <span data-time="">{film.duration}</span>
            <div className="film-row">
              <p>With sound. The words light up as he speaks.</p>
              <div className="film-more">
                <input
                  type="range"
                  min="0"
                  max="79"
                  step="0.1"
                  defaultValue="0"
                  aria-label="Position"
                />
                <button className="film-mute" type="button" data-mute="" aria-pressed="false">
                  Mute
                </button>
                <button type="button" data-full="">
                  Full screen
                </button>
              </div>
            </div>
          </div>
          <p className="film-status" role="status" data-film-status="" />
          <figcaption>{film.caption}</figcaption>
          <details>
            <summary>Read what he says</summary>
            {film.lines.map((line) => (
              <p key={line.text} data-starts={line.starts.join(' ')}>
                {line.text}
              </p>
            ))}
          </details>
        </div>
      </div>
    </figure>
  );
}
