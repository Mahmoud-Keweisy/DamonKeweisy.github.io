import type { CertificateDocument } from '@/content/qualifications';
import { asset } from '@/content/site';

interface Props {
  readonly document: CertificateDocument;
  readonly sizes: string;
}

/** A display copy of an issuer document. The original PDF stays one step away. */
export function CertificateImage({ document, sizes }: Props) {
  const { id, alt, page } = document;
  const [width, height] = page;
  const widths = width > height ? [480, 640, 960, 1440] : [360, 720, 1080];
  const middle = widths.at(-2) ?? width;
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={widths.map((w) => `${asset(`/previews/${id}-${w}.avif`)} ${w}w`).join(', ')}
        sizes={sizes}
      />
      <img
        src={asset(`/previews/${id}.webp`)}
        width={middle}
        height={Math.round((middle * height) / width)}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}
