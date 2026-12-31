import { degree, languages, tools } from '@/content/qualifications';

export function Education() {
  return (
    <section id="education" className="quiet" aria-labelledby="education-title">
      <div className="page education">
        <h2 id="education-title">Education and languages</h2>
        <div className="degree">
          <h3>{degree.title}</h3>
          <p>{degree.institution}</p>
          <p>
            {degree.status}, expected {degree.expected}
          </p>
          <p className="aside">
            The university was formerly <span lang="pl">{degree.formerly}</span>.
          </p>
          <h3 className="tools">Classroom and office tools</h3>
          <p>
            {tools.slice(0, -1).join(', ')} and {tools.at(-1)}
          </p>
        </div>
        <dl className="languages">
          {languages.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>
                {item.level}
                {'detail' in item ? <span>{item.detail}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
