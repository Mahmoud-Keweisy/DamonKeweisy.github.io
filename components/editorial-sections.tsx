import { certificateById } from '@/content/certificates';
import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import {
  education,
  interests,
  languages,
  leadershipActivities,
  professionalDevelopment,
  professionalQualifications,
  referencesStatement,
  skills,
  supportingCourses,
  tools,
} from '@/content/qualifications';
import {
  classroomPractice,
  lessonStages,
  sampleFrameworkNotice,
  sampleLessonFrameworks,
  teachingApproach,
  teachingFocus,
} from '@/content/teaching';

function number(value: number) {
  return String(value).padStart(2, '0');
}

export function ProfileSection() {
  return (
    <>
      <section className="section" id="profile" aria-labelledby="profile-title">
        <div className="site-shell section-grid">
          <p className="section-kicker">01 · Professional profile</p>
          <h2 className="section-heading" id="profile-title">
            English learnt through use.
          </h2>
          <p className="section-intro">{profile.introduction}</p>
          <p className="profile-statement">
            Learners need to <em>hear, understand, practise and use</em> English. Structure gives
            each of those moments a clear purpose.
          </p>
          <div className="profile-support" aria-label="Teaching methods">
            <p>Classroom practice</p>
            <ul className="term-list">
              {profile.lessonMethods.map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="paper-band">
        <div className="site-shell paper-band__inner">
          <p className="paper-band__label">Teaching approach</p>
          <p className="paper-band__statement">
            Structured. Interactive.
            <span>Learner-centred.</span>
          </p>
        </div>
      </div>
    </>
  );
}

export function ExperienceSection() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="site-shell section-grid">
        <p className="section-kicker">02 · Experience</p>
        <h2 className="section-heading" id="experience-title">
          Teaching in Warsaw.
        </h2>
        <p className="section-intro">
          Experience across preschool and primary-school classrooms, with lessons shaped around
          practical language, participation and clear routines.
        </p>

        <ol className="experience-list">
          {experience.map((entry) => (
            <li
              className="experience-item"
              data-category={entry.category}
              key={`${entry.organisation}-${entry.role}`}
            >
              <div className="experience-item__date">
                {entry.period?.display ?? 'Additional experience'}
              </div>
              <div>
                <h3 className="experience-item__role">{entry.role}</h3>
                <p className="experience-item__organisation">
                  {entry.organisation} · {entry.location}
                </p>
              </div>
              <div className="experience-item__content">
                <p className="experience-item__summary">{entry.responsibilities[0]}</p>
                <ul className="experience-detail-list">
                  {entry.responsibilities.slice(1).map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ApproachSection() {
  return (
    <section className="section" id="approach" aria-labelledby="approach-title">
      <div className="site-shell section-grid">
        <p className="section-kicker">03 · Teaching approach</p>
        <h2 className="section-heading" id="approach-title">
          A lesson with direction.
        </h2>
        <p className="section-intro">{teachingApproach.summary}</p>

        <ol className="process-list">
          {teachingApproach.process.map((item) => (
            <li className="process-step" key={item.step}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>

        <div className="focus-grid" aria-label="Teaching focus">
          {teachingFocus.map((item, index) => (
            <article className="focus-piece" key={item.title}>
              <span className="focus-piece__index">{number(index + 1)}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="values-rail">
          <p>Teaching values</p>
          <ul>
            {teachingApproach.values.map((value) => (
              <li key={value}>{value}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function PracticeSection() {
  return (
    <section className="section" id="practice" aria-labelledby="practice-title">
      <div className="site-shell section-grid">
        <p className="section-kicker">04 · In the classroom</p>
        <h2 className="section-heading" id="practice-title">
          From instruction to communication.
        </h2>
        <p className="section-intro">
          Preschool learners encounter English through story, rhythm, activity and response.
          Primary-school learners build vocabulary, pronunciation, basic grammar and speaking
          confidence through guided use.
        </p>

        <div className="practice-notes">
          {Object.values(classroomPractice).map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="lesson-journey-heading">
          <p>A typical lesson</p>
          <p>Seven stages, adapted to the learner group and classroom situation.</p>
        </div>
        <ol className="lesson-journey">
          {lessonStages.map((stage) => (
            <li key={stage.step}>
              <span className="lesson-journey__number">{number(stage.step)}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </li>
          ))}
        </ol>

        <div className="activity-line">
          <p>Classroom activity</p>
          <ul className="term-list">
            {teachingApproach.activityTypes.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SampleLessonsSection() {
  return (
    <section className="section" id="lessons" aria-labelledby="lessons-title">
      <div className="site-shell section-grid">
        <p className="section-kicker">05 · Sample lessons</p>
        <h2 className="section-heading" id="lessons-title">
          Frameworks for active English.
        </h2>
        <p className="section-intro">{sampleFrameworkNotice}</p>

        <div className="lesson-plans">
          {sampleLessonFrameworks.map((lesson, index) => (
            <details className="lesson-plan" key={lesson.title}>
              <summary>
                <span className="lesson-plan__number">{number(index + 1)}</span>
                <h3>{lesson.title}</h3>
              </summary>
              <div className="lesson-plan__body">
                <div className="lesson-plan__meta">
                  <strong>{lesson.label}</strong>
                  <br />
                  {lesson.learnerGroup}
                  <p className="lesson-plan__objective">
                    <strong>Objective</strong>
                    <br />
                    {lesson.objective}
                  </p>
                </div>
                <dl className="lesson-plan__sequence">
                  {[
                    ['Warm-up', lesson.warmUp],
                    ['Input', lesson.input],
                    ['Guided practice', lesson.guidedPractice],
                    ['Active task', lesson.activeTask],
                    ['Communication', lesson.communication],
                    ['Feedback', lesson.feedback],
                    ['Review', lesson.review],
                  ].map(([term, detail]) => (
                    <div key={term}>
                      <dt>{term}</dt>
                      <dd>{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QualificationsSection() {
  const primaryQualification = professionalQualifications[0];
  const tesolCertificate = certificateById['world-tesol-academy-120-hour'];

  return (
    <section className="section" id="qualifications" aria-labelledby="qualifications-title">
      <div className="site-shell section-grid">
        <p className="section-kicker">06 · Qualifications</p>
        <h2 className="section-heading" id="qualifications-title">
          Study supported by evidence.
        </h2>
        <p className="section-intro">
          Formal TESOL study sits alongside continuing classroom experience, reflection and further
          academic study.
        </p>

        <div className="qualification-layout">
          <article className="qualification-primary">
            <time className="qualification-primary__date" dateTime={primaryQualification.completed}>
              {primaryQualification.displayDate}
            </time>
            <div>
              <h3>{primaryQualification.title}</h3>
              <p>
                {primaryQualification.issuer} · {primaryQualification.platform}
              </p>
            </div>
          </article>

          <ul className="qualification-list">
            <li>
              <time dateTime={tesolCertificate.issuedOn}>November 2023</time>
              <div>
                <h4>{tesolCertificate.title}</h4>
                <p>{tesolCertificate.issuer}</p>
              </div>
            </li>
            {supportingCourses.map((course) => (
              <li key={course.title}>
                <span>Course evidence</span>
                <div>
                  <h4>{course.title}</h4>
                  <p>{course.provider}</p>
                </div>
              </li>
            ))}
            {education.map((record) => (
              <li key={record.qualification}>
                <time dateTime={String(record.period.startYear)}>{record.period.display}</time>
                <div>
                  <h4>{record.qualification}</h4>
                  <p>
                    {record.institution} · {record.location}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="taxonomy" aria-label="Skills, tools and languages">
          <div className="taxonomy__group">
            <h3>Teaching practice</h3>
            <ul>
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <div className="taxonomy__group">
            <h3>Teaching tools</h3>
            <ul>
              {tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
          <div className="taxonomy__group">
            <h3>Languages</h3>
            <ul>
              {languages.map((language) => (
                <li key={language.language}>
                  <strong>{language.language}</strong> · {language.level}
                  <span>{language.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="supporting-profile">
          <div>
            <p className="supporting-profile__label">Professional development</p>
            <ul>
              {professionalDevelopment.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="supporting-profile__label">Leadership & contribution</p>
            <ul>
              {leadershipActivities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="supporting-profile__label">Professional interests</p>
            <ul>
              {interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="reference-statement">{referencesStatement}</p>
      </div>
    </section>
  );
}
