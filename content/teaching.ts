export interface TeachingApproach {
  readonly summary: string;
  readonly values: readonly string[];
  readonly process: readonly {
    readonly step: number;
    readonly title: string;
    readonly description: string;
  }[];
  readonly typicalLesson: readonly {
    readonly step: number;
    readonly title: string;
  }[];
  readonly activityTypes: readonly string[];
}

export interface TeachingFocus {
  readonly title: string;
  readonly description: string;
}

export interface LessonStage {
  readonly step: number;
  readonly title: string;
  readonly description: string;
}

export interface SampleLessonFramework {
  readonly kind: 'sample-lesson-framework';
  readonly historicalClaim: false;
  readonly label: 'Sample framework';
  readonly title: string;
  readonly learnerGroup: string;
  readonly objective: string;
  readonly warmUp: string;
  readonly input: string;
  readonly guidedPractice: string;
  readonly activeTask: string;
  readonly communication: string;
  readonly feedback: string;
  readonly review: string;
}

export const teachingApproach = {
  summary:
    'Lessons are structured, age-appropriate and adapted to the learner group. Speaking, clear pronunciation, communication and vocabulary are developed through guided learning, active practice and predictable routines.',
  values: [
    'Students should use English during the lesson.',
    'Instructions and language models should be clear.',
    'Every learner should have opportunities to participate.',
    'Confidence grows through practice.',
    'Teaching should adapt to level, pace, developmental needs and the classroom situation.',
  ],
  process: [
    {
      step: 1,
      title: 'Clear Objectives',
      description: 'Set an age-appropriate language and communication focus for the lesson.',
    },
    {
      step: 2,
      title: 'Warm-up & Activation',
      description: 'Use a familiar routine to invite participation and activate known language.',
    },
    {
      step: 3,
      title: 'Guided Learning',
      description: 'Model language clearly and support learners through repetition and prompts.',
    },
    {
      step: 4,
      title: 'Active Practice',
      description: 'Practise through games, storytelling, songs, crafts or themed activities.',
    },
    {
      step: 5,
      title: 'Communication',
      description: 'Give learners structured opportunities to speak and respond in English.',
    },
    {
      step: 6,
      title: 'Feedback & Reinforcement',
      description: 'Use correction, repetition and positive reinforcement, then adapt as needed.',
    },
  ],
  typicalLesson: [
    { step: 1, title: 'Warm-up' },
    { step: 2, title: 'Presentation' },
    { step: 3, title: 'Guided Practice' },
    { step: 4, title: 'Interactive Activity' },
    { step: 5, title: 'Speaking Practice' },
    { step: 6, title: 'Feedback' },
    { step: 7, title: 'Review' },
  ],
  activityTypes: [
    'Storytelling',
    'Speaking games',
    'Vocabulary activities',
    'Themed activities',
    'Songs and rhymes',
    'Craft and sensory activities',
  ],
} as const satisfies TeachingApproach;

export const teachingFocus = [
  {
    title: 'Speaking',
    description: 'Frequent opportunities to use English actively and develop speaking confidence.',
  },
  {
    title: 'Pronunciation',
    description:
      'Clear models, careful repetition and greater awareness of natural spoken British English.',
  },
  {
    title: 'Vocabulary',
    description: 'Useful language introduced and practised in meaningful classroom contexts.',
  },
  {
    title: 'Communication',
    description:
      'English taught as a practical tool for interaction, not only an academic subject.',
  },
  {
    title: 'Learner engagement',
    description:
      'Games, storytelling, activities and interaction selected for the learner group and objective.',
  },
  {
    title: 'Classroom structure',
    description:
      'Clear routines, expectations and transitions that create the conditions for participation.',
  },
] as const satisfies readonly TeachingFocus[];

export const lessonStages = [
  {
    step: 1,
    title: 'Warm-up',
    description: 'Introduce the topic and activate previous knowledge.',
  },
  {
    step: 2,
    title: 'Presentation',
    description: 'Introduce new vocabulary, language or concepts clearly.',
  },
  {
    step: 3,
    title: 'Guided practice',
    description: 'Practise the target language with teacher support.',
  },
  {
    step: 4,
    title: 'Interactive activity',
    description: 'Use English through a game, pair work, group activity or story.',
  },
  {
    step: 5,
    title: 'Speaking practice',
    description: 'Use the target language actively in context.',
  },
  {
    step: 6,
    title: 'Feedback',
    description: 'Correct appropriately, reinforce success and address common difficulties.',
  },
  {
    step: 7,
    title: 'Review',
    description: 'Close with a short review or final reinforcement task.',
  },
] as const satisfies readonly LessonStage[];

export const classroomPractice = {
  management: {
    title: 'Structure that supports learning',
    description:
      'Predictable routines, clear instructions, purposeful transitions and active monitoring help learners participate in a focused, respectful environment.',
  },
  adaptation: {
    title: 'Teaching that responds',
    description:
      'Pace, repetition, instructions, support and active practice are adjusted to learner level, developmental stage, participation and classroom needs.',
  },
  pronunciation: {
    title: 'British English in use',
    description:
      'Listening, repetition and contextual speaking connect clear RP pronunciation with practical communication and growing confidence.',
  },
} as const;

export const sampleFrameworkNotice =
  'These are illustrative sample frameworks based on Damon’s documented teaching methods. They are not records of specific lessons previously taught.';

export const sampleLessonFrameworks = [
  {
    kind: 'sample-lesson-framework',
    historicalClaim: false,
    label: 'Sample framework',
    title: 'Young Learner Story-led Lesson',
    learnerGroup: 'Preschool learners',
    objective: 'Recognise and use a small set of themed English vocabulary through a story.',
    warmUp: 'Begin with a familiar song or rhyme and recall known words from the theme.',
    input:
      'Tell a short, age-appropriate story using repeated target language and clear pronunciation.',
    guidedPractice: 'Pause for supported repetition, naming and simple responses.',
    activeTask: 'Revisit the target words through a speaking game, craft or sensory activity.',
    communication: 'Prompt each learner to name, choose or respond using the target English.',
    feedback:
      'Use clear correction, repetition and positive reinforcement, adapting the pace as needed.',
    review: 'Return to the key story language and invite a final spoken response.',
  },
  {
    kind: 'sample-lesson-framework',
    historicalClaim: false,
    label: 'Sample framework',
    title: 'Vocabulary + Speaking Lesson',
    learnerGroup: 'Primary-school learners',
    objective: 'Use target vocabulary in short spoken responses.',
    warmUp: 'Activate familiar words with a quick speaking game.',
    input: 'Present the target vocabulary with clear meaning and pronunciation.',
    guidedPractice: 'Build accuracy through repetition, prompts and guided responses.',
    activeTask: 'Use a group game that requires learners to recall and say the target words.',
    communication: 'Guide learners to use the vocabulary in short, structured exchanges.',
    feedback:
      'Correct and reinforce key language while adapting support to learner level and pace.',
    review: 'Recall the target vocabulary and finish with a short spoken check.',
  },
  {
    kind: 'sample-lesson-framework',
    historicalClaim: false,
    label: 'Sample framework',
    title: 'Pronunciation + Communication Lesson',
    learnerGroup: 'Primary-school learners',
    objective: 'Pronounce target words clearly and use them in short communication.',
    warmUp: 'Activate familiar vocabulary through listening and repetition.',
    input: 'Model clear British English and RP pronunciation for the target language.',
    guidedPractice: 'Move from group repetition to supported individual responses.',
    activeTask: 'Use a speaking game that combines pronunciation practice with recall.',
    communication: 'Give learners structured opportunities to use the target words with the group.',
    feedback: 'Use specific correction, repetition and positive reinforcement.',
    review: 'Repeat the target language once more and complete a final communication check.',
  },
] as const satisfies readonly SampleLessonFramework[];
