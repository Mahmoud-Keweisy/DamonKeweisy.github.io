/** Months are counted from January 2023. A null span means only the year is on record. */
export interface Post {
  readonly employer: string;
  readonly role: string;
  readonly place: string;
  readonly period: string;
  readonly span: { readonly from: number; readonly to: number } | null;
  readonly yearOnly?: number;
  readonly pupils?: string;
  /** The employer's own logo in public/logos, with its pixel size. */
  readonly logo: {
    readonly file: `/logos/${string}.webp`;
    readonly size: readonly [number, number];
  };
  readonly duties: readonly string[];
}

export const timeline = { firstYear: 2023, years: 4 } as const;

export const teachingPosts: readonly Post[] = [
  {
    employer: 'Active School',
    role: 'English Teacher',
    place: 'Warsaw',
    period: 'January to August 2026',
    span: { from: 36, to: 44 },
    pupils: 'Primary-school pupils',
    logo: { file: '/logos/active-school.webp', size: [393, 101] },
    duties: [
      'Taught speaking, vocabulary, pronunciation and basic grammar.',
      'Planned structured lessons around warm-ups, guided practice, games and speaking activities.',
      'Kept pupils involved through clear routines, group work and interactive tasks.',
      'Adapted lessons to different levels, learning speeds and classroom needs.',
      'Used repetition, correction and positive reinforcement so that pupils spoke English in class.',
    ],
  },
  {
    employer: 'Mini Misie Preschool',
    role: 'English Teacher',
    place: 'Warsaw',
    period: 'January 2024 to December 2025',
    span: { from: 12, to: 36 },
    pupils: 'Preschool children',
    logo: { file: '/logos/mini-misie.webp', size: [308, 68] },
    duties: [
      'Taught English through storytelling, songs, games, crafts and sensory activities.',
      'Created themed activities and seasonal learning corners.',
      'Monitored progress and adapted lessons to the children’s developmental needs.',
      'Organised English showcases.',
      'Worked with teachers and administrators to bring English into the daily routine.',
    ],
  },
  {
    employer: 'Little Academy',
    role: 'English Teacher',
    place: 'Warsaw',
    period: 'During 2023',
    span: null,
    yearOnly: 2023,
    pupils: 'Preschool children',
    logo: { file: '/logos/little-academy.webp', size: [225, 99] },
    duties: [
      'Planned and taught English lessons with songs, games and storytelling.',
      'Encouraged children to speak and answer in English in a supportive classroom.',
      'Kept in touch with parents and staff about each child’s progress.',
    ],
  },
];

export const otherPosts: readonly Post[] = [
  {
    employer: 'Web Tatweer',
    role: 'Branch Support (PR)',
    place: 'Warsaw',
    period: 'January 2024 to January 2026',
    span: { from: 12, to: 37 },
    logo: { file: '/logos/web-tatweer.webp', size: [273, 57] },
    duties: [
      'Supported communication between international teams and local stakeholders, and helped with client contact, project organisation and branch administration.',
    ],
  },
];
