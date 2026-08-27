export interface ContactDetails {
  readonly email: string;
  readonly phone: string;
  readonly linkedIn: {
    readonly label: string;
    readonly url: string;
  };
}

export interface TeacherProfile {
  readonly name: string;
  readonly role: string;
  readonly professionalFocus: string;
  readonly location: {
    readonly city: string;
    readonly country: string;
    readonly label: string;
  };
  readonly contact: ContactDetails;
  readonly introduction: string;
  readonly seoDescription: string;
  readonly learnerGroups: readonly string[];
  readonly lessonMethods: readonly string[];
  readonly teachingPriorities: readonly string[];
  readonly adaptationFactors: readonly string[];
}

export const profile = {
  name: 'Damon Keweisy',
  role: 'English Teacher',
  professionalFocus: 'British English | RP Pronunciation | Communication',
  location: {
    city: 'Warsaw',
    country: 'Poland',
    label: 'Warsaw, Poland',
  },
  contact: {
    email: 'DamonKeweisy@gmail.com',
    phone: '+48 729 403 156',
    linkedIn: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mahmoudkeweisy',
    },
  },
  introduction:
    'Damon teaches preschool and primary-school learners through structured, age-appropriate lessons that create regular opportunities to speak and use English.',
  seoDescription:
    'English teacher in Warsaw specialising in British English, RP pronunciation and practical communication for preschool and primary-school learners.',
  learnerGroups: ['Preschool learners', 'Primary-school learners'],
  lessonMethods: [
    'Speaking practice',
    'Games',
    'Storytelling',
    'Repetition',
    'Guided practice',
    'Consistent lesson routines',
  ],
  teachingPriorities: [
    'Clear pronunciation',
    'Communication',
    'Vocabulary development',
    'Frequent opportunities to speak',
  ],
  adaptationFactors: [
    'Learner level',
    'Learner pace',
    'Developmental needs',
    'Classroom situation',
    'Participation',
    'Learner preferences',
  ],
} as const satisfies TeacherProfile;
