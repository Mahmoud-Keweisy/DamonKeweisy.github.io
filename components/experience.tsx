import { type CSSProperties } from 'react';
import { SectionHeading } from './section-heading';
import { otherPosts, teachingPosts, timeline, type Post } from '@/content/experience';
import { profile } from '@/content/profile';
import { asset } from '@/content/site';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const lastYear = timeline.firstYear + timeline.years - 1;
const years = Array.from({ length: timeline.years }, (_, i) => lastYear - i);

/** Where a post sits on the planner. A post of more than one year fills whole rows. */
function place({ span, yearOnly = timeline.firstYear }: Post) {
  const from = span?.from ?? (yearOnly - timeline.firstYear) * 12;
  const to = span?.to ?? from + 12;
  const first = timeline.firstYear + Math.floor(from / 12);
  const last = timeline.firstYear + Math.floor((to - 1) / 12);
  return {
    start: first === last ? from % 12 : 0,
    end: first === last ? ((to - 1) % 12) + 1 : 12,
    covers: years.filter((year) => year >= first && year <= last),
  };
}
const position = (start: number, end: number, covers: readonly number[]) =>
  ({
    '--months': `${start + 2} / ${end + 2}`,
    '--years': `${years.indexOf(covers[0] ?? lastYear) + 2} / span ${covers.length}`,
  }) as CSSProperties;

function length({ span }: Post) {
  if (!span) return null;
  const months = span.to - span.from;
  return months % 12 ? `${months} months` : `${months / 12} years`;
}

function Logo({ post }: { readonly post: Post }) {
  const [width, height] = post.logo.size;
  return (
    // The name follows in text, so the logo itself needs no description.
    <img
      src={asset(post.logo.file)}
      width={width}
      height={height}
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
}

function Entry({ post }: { readonly post: Post }) {
  const { start, end, covers } = place(post);
  const time = length(post);
  return (
    <li className="post panel" style={position(start, end, covers)}>
      <div className="post-years" aria-hidden="true">
        {covers.map((year) => (
          <p key={year}>
            {year}
            {post.span && <span style={{ '--taught': `${(end / 12) * 100}%` } as CSSProperties} />}
          </p>
        ))}
      </div>
      <div className="post-facts">
        <span className="plate">
          <Logo post={post} />
        </span>
        <h3>{post.employer}</h3>
        <p>
          {post.role}, {post.place}
        </p>
        <p>{post.pupils}</p>
        <p className="post-period">{post.period}</p>
        {time && <p className="post-length">{time}</p>}
      </div>
      <ul className="post-duties">
        {post.duties.map((duty) => (
          <li key={duty}>{duty}</li>
        ))}
      </ul>
    </li>
  );
}

export function Experience() {
  const newest = teachingPosts[0];
  const free = newest ? place(newest).end : 12;
  return (
    <section id="experience" className="quiet" aria-labelledby="experience-title">
      <SectionHeading
        id="experience-title"
        title="Teaching experience"
        note="Newest first. Each school fills the months he taught there."
      />
      <div className="page">
        <div className="planner">
          {MONTHS.map((month) => (
            <span key={month} className="planner-month" aria-hidden="true">
              {month}
            </span>
          ))}
          {years.map((year, row) => (
            <p key={year} className="planner-year" style={{ gridRow: row + 2 }} aria-hidden="true">
              {year}
            </p>
          ))}
          <ol>
            {free < 12 && (
              <li className="post-open" style={position(free, 12, [lastYear])}>
                <p>Open to English teaching posts</p>
                <a href={`mailto:${profile.email}`}>Email Mahmoud</a>
              </li>
            )}
            {teachingPosts.map((post) => (
              <Entry key={post.employer} post={post} />
            ))}
          </ol>
        </div>
        <div className="other-post">
          <h3>Other experience</h3>
          {otherPosts.map((post) => (
            <div key={post.employer}>
              <Logo post={post} />
              <p>
                <strong>
                  {post.role}, {post.employer}, {post.place}
                </strong>
                <br />
                {post.period}
              </p>
              <p>{post.duties[0]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
