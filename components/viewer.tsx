import { CertificateImage } from './certificate-image';
import { documents } from '@/content/qualifications';
import { asset } from '@/content/site';

function Icon({ d }: { readonly d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Progressive enhancement: without scripts each frame links straight to its PDF. */
export function Viewer() {
  return (
    <dialog id="viewer" className="viewer" data-pdfjs={asset('/pdfjs/')}>
      <div className="viewer-stage" data-stage="" tabIndex={0} role="group">
        {documents.map((document) => (
          <div
            key={document.id}
            className="viewer-sheet"
            data-sheet={document.id}
            data-ratio={document.page[0] / document.page[1]}
            hidden
          >
            <CertificateImage document={document} sizes="(min-width: 60rem) 62vw, 100vw" />
            <canvas aria-hidden="true" />
          </div>
        ))}
      </div>
      <div className="viewer-tools">
        <button type="button" data-zoom="out" aria-label="Zoom out">
          <Icon d="M5 12h14" />
        </button>
        <button type="button" data-zoom="fit">
          Fit
        </button>
        <button type="button" data-zoom="in" aria-label="Zoom in">
          <Icon d="M5 12h14M12 5v14" />
        </button>
        <span className="viewer-gap" />
        <button type="button" data-step="-1" aria-label="Previous document">
          <Icon d="M14.5 5.5 8 12l6.5 6.5" />
        </button>
        <button type="button" data-step="1" aria-label="Next document">
          <Icon d="M9.5 5.5 16 12l-6.5 6.5" />
        </button>
      </div>
      <div className="viewer-details">
        {documents.map((document) => (
          <div key={document.id} data-details={document.id} hidden>
            <h2 id={`viewer-${document.id}`}>{document.title}</h2>
            <p className="viewer-links">
              <a href={asset(document.file)}>Open the original PDF ({document.size})</a>
              {document.check ? (
                <a href={document.check.url} rel="noreferrer">
                  {document.check.label}
                </a>
              ) : null}
            </p>
            <dl>
              <div>
                <dt>Issued by</dt>
                <dd>{document.issuer}</dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{document.date}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{document.type}</dd>
              </div>
              {document.reference ? (
                <div>
                  <dt>Number</dt>
                  <dd>{document.reference}</dd>
                </div>
              ) : null}
              <div>
                <dt>Verification</dt>
                <dd>{document.status}</dd>
              </div>
            </dl>
          </div>
        ))}
        <p className="viewer-status" role="status" data-status="" />
      </div>
      <button className="viewer-close" type="button" data-close="" autoFocus>
        Close
      </button>
    </dialog>
  );
}
