type Month = '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12';

export type YearMonth = `${number}-${Month}`;

export type ExperiencePeriod =
  | {
      readonly precision: 'month';
      readonly start: YearMonth;
      readonly end: YearMonth;
      readonly display: string;
    }
  | {
      readonly precision: 'year';
      readonly year: number;
      readonly display: string;
    };

export interface ExperienceEntry {
  readonly organisation: string;
  readonly role: string;
  readonly location: string;
  readonly category: 'teaching' | 'secondary';
  readonly period: ExperiencePeriod | null;
  readonly responsibilities: readonly string[];
}

export const experience = [
  {
    organisation: 'Active School',
    role: 'English Teacher',
    location: 'Warsaw, Poland',
    category: 'teaching',
    period: {
      precision: 'month',
      start: '2026-01',
      end: '2026-08',
      display: 'Jan 2026 – Aug 2026',
    },
    responsibilities: [
      'Delivered structured English lessons for primary-school learners, covering vocabulary, clear pronunciation, basic grammar and communication.',
      'Built speaking confidence through warm-ups, guided practice, games and group work.',
      'Managed the classroom and adapted activities to learner level, pace, participation and the classroom situation.',
      'Used repetition, correction and positive reinforcement to support learning.',
    ],
  },
  {
    organisation: 'Mini Misie Preschool',
    role: 'English Teacher',
    location: 'Warsaw, Poland',
    category: 'teaching',
    period: {
      precision: 'month',
      start: '2024-01',
      end: '2025-12',
      display: 'Jan 2024 – Dec 2025',
    },
    responsibilities: [
      'Delivered preschool English lessons through storytelling, songs, games, crafts, sensory activities and themed activities.',
      'Developed seasonal learning corners and contributed to learner showcases.',
      'Monitored progress and adapted lessons to developmental needs and learning preferences.',
      'Worked collaboratively to support lesson delivery and preschool activities.',
    ],
  },
  {
    organisation: 'Little Academy',
    role: 'English Teacher',
    location: 'Warsaw, Poland',
    category: 'teaching',
    period: {
      precision: 'year',
      year: 2023,
      display: '2023',
    },
    responsibilities: [
      'Delivered preschool English through songs, games and storytelling.',
      'Maintained a supportive environment that encouraged learners to speak and respond in English.',
      'Monitored learner progress and communicated with parents and staff.',
    ],
  },
  {
    organisation: 'Web Tatweer',
    role: 'Branch Support — PR',
    location: 'Warsaw, Poland',
    category: 'secondary',
    period: null,
    responsibilities: [
      'Supported client communication, project organisation and branch administration.',
      'Communicated with local and international stakeholders.',
      'Supported multicultural operations through coordination and cross-cultural communication.',
    ],
  },
] as const satisfies readonly ExperienceEntry[];
