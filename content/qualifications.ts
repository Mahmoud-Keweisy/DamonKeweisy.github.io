export type DocumentId = 'tesol' | 'letter' | 'principles' | 'acquisition';

export interface CertificateDocument {
  readonly id: DocumentId;
  readonly title: string;
  readonly issuer: string;
  readonly date: string;
  readonly isoDate: string;
  readonly type: string;
  readonly reference?: string;
  readonly status: string;
  readonly file: `/certificates/${string}.pdf`;
  readonly size: string;
  readonly check?: { readonly label: string; readonly url: `https://${string}` };
  /** Page size in PDF points, taken from the original. */
  readonly page: readonly [width: number, height: number];
  readonly alt: string;
}

/** The four issuer documents, in hanging order. */
export const documents: readonly CertificateDocument[] = [
  {
    id: 'principles',
    title: 'Teach English Now! Foundational Principles',
    issuer: 'Arizona State University, through Coursera',
    date: '28 January 2024',
    isoDate: '2024-01-28',
    type: 'Certificate for an individual online course',
    reference: 'W8KNQX3EN9MX',
    status: 'Coursera confirms this certificate on its own page.',
    file: '/certificates/coursera-foundational-principles.pdf',
    size: '374 KB',
    check: { label: 'Check with Coursera', url: 'https://coursera.org/verify/W8KNQX3EN9MX' },
    page: [792, 612],
    alt: 'Course certificate from Arizona State University and Coursera for Teach English Now! Foundational Principles, dated 28 January 2024',
  },
  {
    id: 'acquisition',
    title: 'Teach English Now! Theories of Second Language Acquisition',
    issuer: 'Arizona State University, through Coursera',
    date: '2 February 2024',
    isoDate: '2024-02-02',
    type: 'Certificate for an individual online course',
    reference: 'SBRP4CPCHNG2',
    status: 'Coursera confirms this certificate on its own page.',
    file: '/certificates/coursera-second-language-acquisition.pdf',
    size: '310 KB',
    check: { label: 'Check with Coursera', url: 'https://coursera.org/verify/SBRP4CPCHNG2' },
    page: [792, 612],
    alt: 'Course certificate from Arizona State University and Coursera for Teach English Now! Theories of Second Language Acquisition, dated 2 February 2024',
  },
  {
    id: 'tesol',
    title: '120-Hour TESOL/TEFL Certificate',
    issuer: 'World TESOL Academy',
    date: '29 November 2023',
    isoDate: '2023-11-29',
    type: 'Teaching certificate, accredited by ACCREDITAT and The CPD Certification Service',
    reference: 'WTA22278291',
    status: 'The academy has no public record page. It checks certificate numbers through a form.',
    file: '/certificates/world-tesol-academy-120-hour-tesol-tefl.pdf',
    size: '3.1 MB',
    check: {
      label: 'Ask the academy',
      url: 'https://www.worldtesolacademy.com/certificate-verification/',
    },
    page: [2000, 1413],
    alt: '120-Hour TESOL/TEFL Certificate from World TESOL Academy, number WTA22278291, dated 29 November 2023',
  },
  {
    id: 'letter',
    title: 'Letter of recommendation',
    issuer: 'World TESOL Academy',
    date: '4 December 2023',
    isoDate: '2023-12-04',
    type: 'Supporting letter for the 120-hour certificate, not a separate qualification',
    status: 'The letter quotes certificate number WTA22278291.',
    file: '/certificates/world-tesol-academy-recommendation.pdf',
    size: '297 KB',
    page: [595, 842],
    alt: 'Letter of recommendation from World TESOL Academy supporting the 120-hour certificate, dated 4 December 2023',
  },
];

export interface QualificationRecord {
  readonly title: string;
  readonly issuer: string;
  readonly date: string;
  readonly document?: DocumentId;
  readonly check?: { readonly label: string; readonly url: `https://${string}` };
}

/** Every qualification as text. Two are held by their issuers without a document here. */
export const qualifications: readonly QualificationRecord[] = [
  {
    title: 'EF SET English Certificate, C2 Proficient (75/100)',
    issuer: 'EF SET',
    date: '19 July 2025',
    check: { label: 'Check with EF SET', url: 'https://cert.efset.org/en/3REsWB' },
  },
  {
    title: '120-Hour TESOL/TEFL Certificate',
    issuer: 'World TESOL Academy',
    date: '29 November 2023',
    document: 'tesol',
  },
  {
    title: 'Teach English Now! Foundational Principles',
    issuer: 'Arizona State University, through Coursera',
    date: '28 January 2024',
    document: 'principles',
  },
  {
    title: 'Teach English Now! Theories of Second Language Acquisition',
    issuer: 'Arizona State University, through Coursera',
    date: '2 February 2024',
    document: 'acquisition',
  },
  {
    title: 'Team Management, Managerial Training',
    issuer: 'Wrocławska Akademia Biznesu, through NAVOICA',
    date: '17 April 2025',
  },
];

export const degree = {
  title: 'B.Eng. Computer Science Engineering',
  status: 'In progress',
  expected: 'June 2027',
  institution: 'VIZJA University, Warsaw',
  formerly: 'Akademia Ekonomiczno-Humanistyczna w Warszawie',
} as const;

export const languages = [
  { name: 'English', level: 'C2 Proficient', detail: 'EF SET, 75/100' },
  { name: 'Arabic', level: 'Native' },
  { name: 'Polish', level: 'Conversational', detail: 'Everyday and workplace' },
] as const;

export const tools = ['LIBRUS', 'LiveKid', 'Google Workspace', 'Canva', 'Zoom'] as const;
