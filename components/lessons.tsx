import { SectionHeading } from './section-heading';
import { lessonParts, sampleLessons, sampleNotice } from '@/content/teaching';

export function Lessons() {
  return (
    <div id="sample-lessons" className="lessons">
      <SectionHeading title="Sample lessons" note={sampleNotice} />
      <div className="notebook" role="region" aria-label="Three sample lessons" tabIndex={0}>
        <div className="notebook-pages">
          {sampleLessons.map((lesson) => (
            <article key={lesson.title} className="sheet">
              <header>
                <h3>{lesson.title}</h3>
                <p>{lesson.pupils}, sample framework</p>
              </header>
              <dl>
                {lessonParts.map(([key, label]) => (
                  <div key={key}>
                    <dt>{label}</dt>
                    <dd>{lesson[key]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
