'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  certificateGalleryDocuments as galleryDocuments,
  type CertificateGalleryDocument,
} from '@/content/certificates';

type RenderState = 'waiting' | 'loading' | 'ready' | 'error';

interface AnnotationLink {
  readonly id: string;
  readonly href: string;
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

function formatDocumentDate(value: CertificateGalleryDocument['date']) {
  const [year, month = 1, day = 1] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function isExternalUrl(value: unknown): value is string {
  return typeof value === 'string' && /^https?:\/\//i.test(value);
}

function PdfDocument({ document }: { readonly document: CertificateGalleryDocument }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [renderWidth, setRenderWidth] = useState(0);
  const [renderState, setRenderState] = useState<RenderState>('waiting');
  const [annotationLinks, setAnnotationLinks] = useState<readonly AnnotationLink[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { damping: 24, stiffness: 190, mass: 0.65 });
  const rotateY = useSpring(rawRotateY, { damping: 24, stiffness: 190, mass: 0.65 });

  useEffect(() => {
    const target = containerRef.current;
    if (!target) return;

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '420px 0px' }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const target = containerRef.current;
    if (!target) return;

    let animationFrame = 0;
    const measure = () => {
      const nextWidth = Math.max(1, Math.round(target.getBoundingClientRect().width));
      setRenderWidth((currentWidth) =>
        Math.abs(currentWidth - nextWidth) > 1 ? nextWidth : currentWidth
      );
    };
    const scheduleMeasure = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(measure);
    };

    measure();

    const resizeObserver = new ResizeObserver(scheduleMeasure);
    resizeObserver.observe(target);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isNearViewport || renderWidth < 1) return;

    let disposed = false;
    let loadingTask: { destroy: () => Promise<void> } | undefined;
    let renderTask: { cancel: () => void } | undefined;

    const renderPdf = async () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      setRenderState('loading');

      try {
        const pdfjs = await import('pdfjs-dist');
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.mjs';

        const task = pdfjs.getDocument({
          url: document.source,
          standardFontDataUrl: '/pdfjs/standard_fonts/',
        });
        loadingTask = task;
        const pdf = await task.promise;
        const page = await pdf.getPage(1);

        if (disposed) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const cssWidth = renderWidth;
        const cssScale = cssWidth / baseViewport.width;
        const cssViewport = page.getViewport({ scale: cssScale });
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);
        const renderViewport = page.getViewport({ scale: cssScale * outputScale });

        canvas.width = Math.max(1, Math.floor(renderViewport.width));
        canvas.height = Math.max(1, Math.floor(renderViewport.height));

        const taskRender = page.render({ canvas, viewport: renderViewport });
        renderTask = taskRender;
        const [annotations] = await Promise.all([
          page.getAnnotations({ intent: 'display' }),
          taskRender.promise,
        ]);

        if (disposed) return;

        const links = annotations.flatMap((annotation, index): AnnotationLink[] => {
          const href = isExternalUrl(annotation.url)
            ? annotation.url
            : isExternalUrl(annotation.unsafeUrl)
              ? annotation.unsafeUrl
              : undefined;

          if (!href || !Array.isArray(annotation.rect)) return [];

          const [x1, y1] = cssViewport.convertToViewportPoint(
            annotation.rect[0],
            annotation.rect[1]
          );
          const [x2, y2] = cssViewport.convertToViewportPoint(
            annotation.rect[2],
            annotation.rect[3]
          );
          const left = Math.min(x1, x2);
          const top = Math.min(y1, y2);

          return [
            {
              id: `${annotation.id ?? index}-${href}`,
              href,
              left: (left / cssViewport.width) * 100,
              top: (top / cssViewport.height) * 100,
              width: (Math.abs(x2 - x1) / cssViewport.width) * 100,
              height: (Math.abs(y2 - y1) / cssViewport.height) * 100,
            },
          ];
        });

        setAnnotationLinks(links);
        setRenderState('ready');
      } catch (error) {
        if (
          !disposed &&
          !(error instanceof Error && error.name === 'RenderingCancelledException')
        ) {
          setRenderState('error');
        }
      }
    };

    void renderPdf();

    return () => {
      disposed = true;
      renderTask?.cancel();
      void loadingTask?.destroy();
    };
  }, [document.source, isNearViewport, renderWidth]);

  const returnToRest = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    shellRef.current?.style.setProperty('--pointer-x', '50%');
    shellRef.current?.style.setProperty('--pointer-y', '50%');
  };

  const respondToPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    rawRotateX.set((0.5 - y) * 4.2);
    rawRotateY.set((x - 0.5) * 4.8);
    shellRef.current?.style.setProperty('--pointer-x', `${x * 100}%`);
    shellRef.current?.style.setProperty('--pointer-y', `${y * 100}%`);
  };

  return (
    <div
      className="certificate-document-wrap"
      ref={containerRef}
      data-certificate-source={document.source}
    >
      <motion.div
        className="certificate-tilt"
        style={{ rotateX, rotateY }}
        onPointerMove={respondToPointer}
        onPointerLeave={returnToRest}
      >
        <div
          className="certificate-document-shell"
          ref={shellRef}
          style={{ aspectRatio: `${document.ratio} / 1` }}
          data-ready={renderState === 'ready'}
          data-render-state={renderState}
          aria-busy={renderState === 'waiting' || renderState === 'loading'}
        >
          <canvas
            ref={canvasRef}
            className="certificate-canvas"
            role="img"
            aria-label={`Rendered first page of ${document.title}`}
            data-certificate-canvas
          />

          {renderState !== 'ready' && renderState !== 'error' ? (
            <div className="certificate-placeholder" role="status">
              <span>
                {renderState === 'waiting' ? 'Document queued' : 'Rendering original PDF…'}
              </span>
              <strong>{document.title}</strong>
            </div>
          ) : null}

          {renderState === 'error' ? (
            <div className="certificate-error" role="status">
              <span>Preview unavailable</span>
              <strong>{document.title}</strong>
              <a href={document.source} target="_blank" rel="noreferrer">
                Open original PDF
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          ) : null}

          {renderState === 'ready' && annotationLinks.length > 0 ? (
            <div className="annotation-layer" aria-label="Certificate links">
              {annotationLinks.map((link) => (
                <a
                  className="pdf-annotation"
                  href={link.href}
                  key={link.id}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Verify ${document.title} from the embedded PDF link (opens in a new tab)`}
                  style={{
                    left: `${link.left}%`,
                    top: `${link.top}%`,
                    width: `${link.width}%`,
                    height: `${link.height}%`,
                  }}
                />
              ))}
            </div>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}

export function CertificateGallery() {
  return (
    <div className="certificate-list" data-certificate-gallery>
      {galleryDocuments.map((document) => (
        <article
          className="certificate-record"
          data-orientation={document.orientation}
          data-document-kind={document.kind === 'Supporting document' ? 'supporting' : 'credential'}
          key={document.id}
          aria-labelledby={`certificate-${document.id}`}
        >
          <PdfDocument document={document} />

          <div className="certificate-meta">
            <p className="certificate-meta__type">{document.kind}</p>
            <h3 id={`certificate-${document.id}`}>{document.title}</h3>
            <p className="certificate-meta__issuer">
              {document.issuer}
              {document.issuerDetail ? ` · ${document.issuerDetail}` : ''}
            </p>
            <p className="certificate-meta__description">{document.description}</p>
            <dl className="certificate-meta__details">
              <dt>Issued</dt>
              <dd>{formatDocumentDate(document.date)}</dd>
              {document.credentialId ? (
                <>
                  <dt>Credential</dt>
                  <dd>{document.credentialId}</dd>
                </>
              ) : null}
            </dl>
            <div className="certificate-actions">
              <a className="action-link" href={document.source} target="_blank" rel="noreferrer">
                Open PDF
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              {document.verificationUrl ? (
                <a
                  className="action-link"
                  href={document.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Verify credential
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
