import type { YearMonth } from './experience';

export interface EducationRecord {
  readonly qualification: string;
  readonly institution: string;
  readonly location: string;
  readonly period: {
    readonly startYear: number;
    readonly ongoing: boolean;
    readonly display: string;
  };
}

export interface ProfessionalQualification {
  readonly title: string;
  readonly issuer: string;
  readonly platform: string;
  readonly completed: YearMonth;
  readonly displayDate: string;
}

export interface SupportingCourse {
  readonly kind: 'supporting-course';
  readonly title: string;
  readonly provider: string;
  readonly evidence: 'individual-course-certificate';
}

export interface Language {
  readonly language: string;
  readonly level: string;
  readonly detail: string;
}

export const education = [
  {
    qualification: 'BSc Computer Science',
    institution: 'Akademia Ekonomiczno-Humanistyczna w Warszawie',
    location: 'Warsaw, Poland',
    period: {
      startYear: 2022,
      ongoing: true,
      display: '2022 – Present',
    },
  },
] as const satisfies readonly EducationRecord[];

export const professionalQualifications = [
  {
    title: 'TESOL Professional Certificate',
    issuer: 'Arizona State University',
    platform: 'Coursera',
    completed: '2024-01',
    displayDate: 'Jan 2024',
  },
] as const satisfies readonly ProfessionalQualification[];

export const supportingCourses = [
  {
    kind: 'supporting-course',
    title: 'Teach English Now! Foundational Principles',
    provider: 'Arizona State University via Coursera',
    evidence: 'individual-course-certificate',
  },
  {
    kind: 'supporting-course',
    title: 'Teach English Now! Theories of Second Language Acquisition',
    provider: 'Arizona State University via Coursera',
    evidence: 'individual-course-certificate',
  },
] as const satisfies readonly SupportingCourse[];

export const professionalDevelopment = [
  'Further study alongside classroom experience',
  'Teacher development through practice and reflection',
  'A TESOL foundation in English-language teaching principles and second-language acquisition theory',
] as const;

export const leadershipActivities = [
  'Organised English-themed classroom activities',
  'Led interactive sessions focused on speaking confidence',
  'Assisted with school-wide cultural and language events',
  'Contributed beyond individual lesson delivery',
] as const;

export const skills = [
  'Primary-school English',
  'Early childhood English',
  'Lesson planning',
  'Curriculum delivery',
  'Classroom management',
  'Learner engagement',
  'Speaking-focused delivery',
  'Pronunciation support',
  'Vocabulary development',
  'Parent communication',
  'Activity design',
] as const;

export const tools = ['Google Workspace', 'Canva', 'Zoom', 'LiveKid', 'LIBRUS'] as const;

export const languages = [
  {
    language: 'English',
    level: 'C2',
    detail: 'EF SET Certified',
  },
  {
    language: 'Arabic',
    level: 'Native',
    detail: 'Native speaker',
  },
  {
    language: 'Polish',
    level: 'A2',
    detail: 'Basic communication',
  },
] as const satisfies readonly Language[];

export const interests = [
  'Language education',
  'Public speaking',
  'Cross-cultural communication',
] as const;

export const referencesStatement = 'Professional references are available upon request.';
