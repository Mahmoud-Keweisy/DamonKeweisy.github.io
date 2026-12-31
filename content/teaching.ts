export type Lead = 'teacher' | 'children' | 'both';

export interface Stage {
  readonly name: string;
  readonly teacher: string;
  readonly children: string;
  readonly lead: Lead;
}

/** The six documented stages of Mahmoud's lessons, set out as a lesson plan. */
export const stages: readonly Stage[] = [
  {
    name: 'Clear objectives',
    teacher: 'Sets one language focus and one communication focus to suit the age group.',
    children: 'Hear what the lesson is about.',
    lead: 'teacher',
  },
  {
    name: 'Warm-up',
    teacher: 'Opens with a familiar routine.',
    children: 'Join in and recall the English they already know.',
    lead: 'both',
  },
  {
    name: 'Guided learning',
    teacher: 'Models the new language clearly, then prompts.',
    children: 'Repeat it with support.',
    lead: 'teacher',
  },
  {
    name: 'Active practice',
    teacher: 'Runs a game, story, song, craft or themed activity.',
    children: 'Practise the new language inside the activity.',
    lead: 'children',
  },
  {
    name: 'Communication',
    teacher: 'Gives every child a structured turn to talk.',
    children: 'Speak and respond in English.',
    lead: 'children',
  },
  {
    name: 'Feedback and reinforcement',
    teacher: 'Corrects, repeats and praises, then adapts what comes next.',
    children: 'Try the language again.',
    lead: 'teacher',
  },
];

export const lessonParts = [
  ['objective', 'Objective'],
  ['warmUp', 'Warm-up'],
  ['input', 'New language'],
  ['guidedPractice', 'Guided practice'],
  ['activity', 'Activity'],
  ['speaking', 'Speaking'],
  ['feedback', 'Feedback'],
  ['review', 'Review'],
] as const;

type LessonPart = (typeof lessonParts)[number][0];

export type SampleLesson = {
  readonly title: string;
  readonly pupils: string;
} & Readonly<Record<LessonPart, string>>;

export const sampleNotice =
  'These are illustrative sample frameworks based on Mahmoud’s documented teaching methods. They are not records of specific lessons previously taught.';

export const sampleLessons: readonly SampleLesson[] = [
  {
    title: 'A story-led lesson',
    pupils: 'Preschool',
    objective: 'Recognise and use a small set of themed words through a story.',
    warmUp: 'A familiar song or rhyme, then the words children already know.',
    input: 'A short story that repeats the target words clearly.',
    guidedPractice: 'Pauses for repeating, naming and simple answers.',
    activity: 'The same words again in a speaking game, craft or sensory activity.',
    speaking: 'Each child names, chooses or answers in English.',
    feedback: 'Clear correction, repetition and praise, at the children’s pace.',
    review: 'Back to the key words of the story for one last spoken answer.',
  },
  {
    title: 'A vocabulary and speaking lesson',
    pupils: 'Primary school',
    objective: 'Use target vocabulary in short spoken answers.',
    warmUp: 'A quick speaking game with familiar words.',
    input: 'Target vocabulary presented with clear meaning and pronunciation.',
    guidedPractice: 'Accuracy built through repetition, prompts and guided answers.',
    activity: 'A group game in which pupils recall and say the words.',
    speaking: 'Short, structured exchanges that use the vocabulary.',
    feedback: 'Key language corrected and reinforced, with support matched to level.',
    review: 'Vocabulary recalled, then a short spoken check.',
  },
  {
    title: 'A pronunciation lesson',
    pupils: 'Primary school',
    objective: 'Pronounce target words clearly and use them with others.',
    warmUp: 'Listening and repeating with familiar vocabulary.',
    input: 'Clear British English models of the target words.',
    guidedPractice: 'Group repetition first, then supported individual answers.',
    activity: 'A speaking game that joins pronunciation with recall.',
    speaking: 'Structured turns using the target words with the group.',
    feedback: 'Specific correction, repetition and praise.',
    review: 'The target words once more, then a final speaking check.',
  },
];
