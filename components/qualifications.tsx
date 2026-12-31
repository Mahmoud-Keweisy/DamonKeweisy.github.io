import { CertificateImage } from './certificate-image';
import { SectionHeading } from './section-heading';
import { documents, qualifications, type DocumentId } from '@/content/qualifications';
import { profile } from '@/content/profile';
import { asset } from '@/content/site';

const hanging: readonly DocumentId[] = ['tesol', 'letter', 'principles', 'acquisition'];
const byId = Object.fromEntries(documents.map((d) => [d.id, d]));

const course = '(min-width: 90rem) 17rem, (min-width: 68rem) 20vw, (min-width: 34rem) 38vw, 80vw';
const sizes: Record<DocumentId, string> = {
  tesol: '(min-width: 90rem) 29rem, (min-width: 68rem) 32vw, (min-width: 44rem) 46vw, 80vw',
  letter: '(min-width: 90rem) 13rem, (min-width: 68rem) 15vw, (min-width: 44rem) 22vw, 30vw',
  principles: course,
  acquisition: course,
};

function Frame({ id }: { readonly id: DocumentId }) {
  const document = byId[id];
  if (!document) return null;
  return (
    <figure className={`hang hang-${id}`}>
      <div className="hook">
        <span className="pool" />
        <a className="frame" href={asset(document.file)} data-document={id}>
          {/* Built from the wall outwards: sides, mount, glass, moulding, lamp. */}
          <span className="box">
            <span className="sides" />
            <span className="ends" />
            <span className="mount">
              <CertificateImage document={document} sizes={sizes[id]} />
            </span>
            <span className="glass" />
            <span className="moulding" />
            <span className="lamp" />
          </span>
          <span className="visually-hidden">Open document</span>
        </a>
      </div>
      <figcaption>
        <strong>{document.title}</strong>
        {id === 'letter' ? 'Supports the 120-hour certificate' : document.issuer}
        <br />
        <time dateTime={document.isoDate}>{document.date}</time>
      </figcaption>
    </figure>
  );
}

export function Qualifications() {
  return (
    <section id="qualifications" className="wall gallery" aria-labelledby="qualifications-title">
      <SectionHeading
        id="qualifications-title"
        title="Qualifications"
        note="Choose a frame to read the document as it was issued."
      />
      <div className="picture-rail" />
      <div className="gallery-field" data-wall="">
        <div className="page gallery-hang">
          {hanging.map((id) => (
            <Frame key={id} id={id} />
          ))}
        </div>
      </div>
      <div className="dado-rail" />
      <div className="wainscot">
        <div className="page">
          <div className="panel">
            <table>
              <caption>All qualifications</caption>
              <thead>
                <tr>
                  <th scope="col">Qualification</th>
                  <th scope="col">Awarded by</th>
                  <th scope="col">Date</th>
                  <th scope="col">Check</th>
                </tr>
              </thead>
              <tbody>
                {qualifications.map((item) => {
                  const document = item.document ? byId[item.document] : undefined;
                  const check = item.check ?? document?.check;
                  return (
                    <tr key={item.title}>
                      <th scope="row">{item.title}</th>
                      <td>{item.issuer}</td>
                      <td>{item.date}</td>
                      <td>
                        {check ? (
                          <a href={check.url} rel="noreferrer">
                            {check.label}
                            <span className="visually-hidden">: {item.title}</span>
                          </a>
                        ) : (
                          <a href={`mailto:${profile.email}`}>Ask Mahmoud</a>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="skirting" />
    </section>
  );
}
