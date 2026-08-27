export type ISODate = `${number}-${number}-${number}`;
export type YearMonth = `${number}-${number}`;
export type PublicCertificatePath = `/certificates/${string}.pdf`;

export type CertificateId =
  | 'asu-foundational-principles'
  | 'asu-second-language-acquisition'
  | 'world-tesol-academy-120-hour';

export type CertificateDocumentId =
  | 'coursera-w8knqx3en9mx'
  | 'coursera-sbrp4cpchng2'
  | 'world-tesol-academy-wta22278291'
  | 'world-tesol-academy-recommendation';

export type VerificationKind = 'embedded-link' | 'issuer-manual-form';

export interface CertificateDocumentReference {
  readonly id: CertificateDocumentId;
  readonly publicPath: PublicCertificatePath;
}

export interface CertificateVerification {
  readonly kind: VerificationKind;
  readonly url: `https://${string}`;
}

export interface CertificateRecord {
  readonly id: CertificateId;
  readonly title: string;
  readonly issuer: string;
  readonly issuerUnit?: string;
  readonly platform?: string;
  readonly issuedOn: ISODate;
  readonly displayDate?: YearMonth;
  readonly credentialId: string;
  readonly accreditors?: readonly string[];
  readonly primaryDocument: CertificateDocumentReference;
  readonly supportingDocuments: readonly CertificateDocumentReference[];
  readonly verification: CertificateVerification;
}

export interface CertificateGalleryDocument {
  readonly id: string;
  readonly credentialId?: string;
  readonly title: string;
  readonly issuer: string;
  readonly issuerDetail?: string;
  readonly date: ISODate | YearMonth;
  readonly kind: 'Certificate evidence' | 'Supporting document';
  readonly description: string;
  readonly source: PublicCertificatePath;
  readonly verificationUrl?: `https://${string}`;
  readonly ratio: number;
  readonly orientation: 'landscape' | 'portrait';
}

/**
 * Public certificate content only. File hashes, source names, PDF geometry, and
 * annotation evidence live in certificate-provenance.json and are checked by
 * scripts/check-certificates.mjs.
 */
export const certificates = [
  {
    id: 'asu-foundational-principles',
    title: 'Teach English Now! Foundational Principles',
    issuer: 'Arizona State University',
    issuerUnit: 'Global Launch',
    platform: 'Coursera',
    issuedOn: '2024-01-28',
    credentialId: 'W8KNQX3EN9MX',
    primaryDocument: {
      id: 'coursera-w8knqx3en9mx',
      publicPath: '/certificates/coursera-foundational-principles.pdf',
    },
    supportingDocuments: [],
    verification: {
      kind: 'embedded-link',
      url: 'https://coursera.org/verify/W8KNQX3EN9MX',
    },
  },
  {
    id: 'asu-second-language-acquisition',
    title: 'Teach English Now! Theories of Second Language Acquisition',
    issuer: 'Arizona State University',
    issuerUnit: 'Global Launch',
    platform: 'Coursera',
    issuedOn: '2024-02-02',
    displayDate: '2024-02',
    credentialId: 'SBRP4CPCHNG2',
    primaryDocument: {
      id: 'coursera-sbrp4cpchng2',
      publicPath: '/certificates/coursera-second-language-acquisition.pdf',
    },
    supportingDocuments: [],
    verification: {
      kind: 'embedded-link',
      url: 'https://coursera.org/verify/SBRP4CPCHNG2',
    },
  },
  {
    id: 'world-tesol-academy-120-hour',
    title: '120-Hour TESOL/TEFL Certificate',
    issuer: 'World TESOL Academy',
    issuedOn: '2023-11-29',
    credentialId: 'WTA22278291',
    accreditors: ['ACCREDITAT', 'The CPD Certification Service'],
    primaryDocument: {
      id: 'world-tesol-academy-wta22278291',
      publicPath: '/certificates/world-tesol-academy-120-hour-tesol-tefl.pdf',
    },
    supportingDocuments: [
      {
        id: 'world-tesol-academy-recommendation',
        publicPath: '/certificates/world-tesol-academy-recommendation.pdf',
      },
    ],
    verification: {
      kind: 'issuer-manual-form',
      url: 'https://www.worldtesolacademy.com/certificate-verification/',
    },
  },
] as const satisfies readonly CertificateRecord[];

export const certificateById = Object.fromEntries(
  certificates.map((certificate) => [certificate.id, certificate])
) as Readonly<Record<CertificateId, (typeof certificates)[number]>>;

function toGalleryDocument(
  certificate: CertificateRecord,
  ratio: number,
  description: string
): CertificateGalleryDocument {
  return {
    id: certificate.id,
    credentialId: certificate.credentialId,
    title: certificate.title,
    issuer: certificate.issuer,
    issuerDetail: [certificate.issuerUnit, certificate.platform].filter(Boolean).join(' · '),
    date: certificate.displayDate ?? certificate.issuedOn,
    kind: 'Certificate evidence',
    description,
    source: certificate.primaryDocument.publicPath,
    verificationUrl: certificate.verification.url,
    ratio,
    orientation: 'landscape',
  };
}

const worldTesolCertificate = certificateById['world-tesol-academy-120-hour'];
const worldTesolRecommendation = worldTesolCertificate.supportingDocuments[0];

if (!worldTesolRecommendation) {
  throw new Error('The World TESOL Academy recommendation document is required.');
}

/**
 * The complete publication model for the interactive certificate gallery.
 * Components render this list directly so evidence titles, paths and dates do
 * not drift into presentation code.
 */
export const certificateGalleryDocuments: readonly CertificateGalleryDocument[] = [
  toGalleryDocument(
    certificateById['asu-foundational-principles'],
    792 / 612,
    'An original course certificate supporting Damon’s TESOL study with Arizona State University through Coursera.'
  ),
  toGalleryDocument(
    certificateById['asu-second-language-acquisition'],
    792 / 612,
    'An original course certificate supporting Damon’s TESOL study with Arizona State University through Coursera.'
  ),
  toGalleryDocument(
    worldTesolCertificate,
    2000 / 1413,
    'The original 120-hour TESOL/TEFL certificate, presented as issued and supported by the academy’s recommendation letter.'
  ),
  {
    id: worldTesolRecommendation.id,
    title: 'TESOL/TEFL recommendation letter',
    issuer: worldTesolCertificate.issuer,
    date: '2023-12-04',
    kind: 'Supporting document',
    description:
      'The original academy letter supporting the 120-hour TESOL/TEFL certificate. It is presented as supporting evidence, not as a separate qualification.',
    source: worldTesolRecommendation.publicPath,
    ratio: 595 / 842,
    orientation: 'portrait',
  },
];
