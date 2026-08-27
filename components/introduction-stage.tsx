'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { IntroductionMedia } from '@/content/media';
import { profile } from '@/content/profile';

export function IntroductionStage({ media }: { readonly media: IntroductionMedia }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const endCardRef = useRef<HTMLDivElement>(null);
  const [hasEnded, setHasEnded] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const hasVideo = Boolean(media.videoSrc) && !hasFailed;
  const focusLine = profile.professionalFocus.replaceAll(' | ', ' · ');
  const mediaStyle =
    hasVideo && media.posterSrc
      ? ({ '--introduction-poster': `url(${media.posterSrc})` } as CSSProperties)
      : undefined;

  useEffect(() => {
    if (hasEnded) endCardRef.current?.focus();
  }, [hasEnded]);

  const replay = () => {
    const video = videoRef.current;
    if (!video) return;

    setHasEnded(false);
    video.currentTime = 0;
    video.focus();
    void video.play().catch(() => undefined);
  };

  const revealEndCard = () => {
    setHasEnded(true);
  };

  return (
    <div className="introduction-stage" data-ended={hasEnded} data-video-available={hasVideo}>
      <div className="introduction-stage__grid">
        <div className="introduction-media-column" data-has-transcript={Boolean(media.transcript)}>
          <div className="introduction-media" data-video-available={hasVideo} style={mediaStyle}>
            {hasVideo && media.videoSrc ? (
              <>
                <video
                  ref={videoRef}
                  className="introduction-video"
                  controls
                  preload="metadata"
                  playsInline
                  poster={media.posterSrc}
                  aria-label={`${profile.name} teacher introduction`}
                  onPlay={() => setHasEnded(false)}
                  onEnded={revealEndCard}
                  onError={() => setHasFailed(true)}
                >
                  <source src={media.videoSrc} type="video/mp4" />
                  {media.hasOpenCaptions ? null : (
                    <track
                      default
                      kind="captions"
                      src={media.captionsSrc}
                      srcLang="en-GB"
                      label="English captions"
                    />
                  )}
                  Your browser does not support HTML video. The contact information remains
                  available alongside this introduction.
                </video>

                <div
                  ref={endCardRef}
                  className="introduction-end-card"
                  aria-hidden={!hasEnded}
                  tabIndex={-1}
                >
                  <div className="introduction-end-card__identity">
                    <p className="introduction-end-card__eyebrow">
                      {profile.role} · {profile.location.label}
                    </p>
                    <p className="introduction-end-card__name">{profile.name}</p>
                    <p className="introduction-end-card__focus">{focusLine}</p>
                  </div>

                  <div className="introduction-end-card__contact">
                    <a href={`mailto:${profile.contact.email}`} tabIndex={hasEnded ? 0 : -1}>
                      {profile.contact.email}
                    </a>
                    <a
                      href={`tel:${profile.contact.phone.replace(/[^\d+]/g, '')}`}
                      tabIndex={hasEnded ? 0 : -1}
                    >
                      {profile.contact.phone}
                    </a>
                  </div>

                  <div className="introduction-end-card__actions">
                    <a
                      className="action-link action-link--solid"
                      href={`mailto:${profile.contact.email}`}
                      tabIndex={hasEnded ? 0 : -1}
                    >
                      Get in Touch
                    </a>
                    <a
                      className="action-link"
                      href={profile.contact.linkedIn.url}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={hasEnded ? 0 : -1}
                    >
                      LinkedIn
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                    <button
                      className="action-link action-button"
                      type="button"
                      onClick={replay}
                      tabIndex={hasEnded ? 0 : -1}
                    >
                      Replay Introduction
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="introduction-fallback" data-video-fallback>
                <p className="introduction-fallback__label">Teacher introduction · Film pending</p>
                <p className="introduction-fallback__statement">
                  Clear pronunciation supports effective communication.
                </p>
                <p className="introduction-fallback__note">
                  {profile.name}’s introduction film is not yet available. His teaching profile,
                  documented experience and direct contact routes remain complete and accessible
                  here.
                </p>
              </div>
            )}
          </div>

          {media.transcript ? (
            <details className="introduction-transcript">
              <summary>Read transcript</summary>
              <div>
                <h3>{media.transcript.heading}</h3>
                {media.transcript.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </details>
          ) : null}
        </div>

        <aside className="contact-composition" id="contact" aria-labelledby="contact-title">
          <p className="contact-composition__kicker">Contact · References available on request</p>
          <div className="contact-composition__identity">
            <h3 id="contact-title">{profile.name}</h3>
            <p>
              {profile.role}
              <br />
              {focusLine}
              <br />
              {profile.location.label}
            </p>
          </div>

          <div>
            <ul className="contact-list">
              <li>
                <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
              </li>
              <li>
                <a href={`tel:${profile.contact.phone.replace(/[^\d+]/g, '')}`}>
                  {profile.contact.phone}
                </a>
              </li>
              <li>
                <a href={profile.contact.linkedIn.url} target="_blank" rel="noreferrer">
                  {profile.contact.linkedIn.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
            <div className="contact-actions">
              <a
                className="action-link action-link--solid"
                href={`mailto:${profile.contact.email}`}
              >
                Get in Touch
              </a>
              <a
                className="action-link"
                href={profile.contact.linkedIn.url}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
