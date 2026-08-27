export interface IntroductionTranscript {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export type IntroductionMedia =
  | {
      readonly videoSrc: `/media/${string}`;
      readonly posterSrc: `/media/${string}`;
      readonly captionsSrc: `/media/${string}`;
      readonly hasOpenCaptions: boolean;
      readonly transcript: IntroductionTranscript;
    }
  | {
      readonly videoSrc: null;
      readonly posterSrc: null;
      readonly captionsSrc: null;
      readonly transcript: null;
    };

/**
 * The approved introduction is published as a local, fast-start MP4. Its
 * supplied image already contains English open captions, so the maintained
 * en-GB caption file is not attached as a second, overlapping video layer.
 * The adjacent HTML transcript provides a text alternative.
 */
export const introductionMedia = {
  videoSrc: '/media/damon-keweisy-introduction.mp4',
  posterSrc: '/media/damon-keweisy-introduction-poster.jpg',
  captionsSrc: '/media/damon-keweisy-introduction.en-GB.vtt',
  hasOpenCaptions: true,
  transcript: {
    heading: 'Teacher introduction transcript',
    paragraphs: [
      'Good teaching is not only about teaching English. It is about making students confident enough to use it.',
      'I am Damon, an English teacher specialising in British English, pronunciation and communication.',
      'I work with young learners and secondary students, helping them develop their speaking, vocabulary, pronunciation and indeed confidence in real communication.',
      'My lessons are structured, interactive and student-centred. I focus on clear explanations, purposeful speaking practice and activities that keep students actively involved rather than simply listening to the teacher.',
      'As a British English speaker, I also place strong emphasis on accurate pronunciation, natural speech and clear communication.',
      'My goal is simple: students should leave the classroom not only knowing more English, but feeling more confident using it.',
      'I am currently open for teaching opportunities in schools, international schools and British curriculum schools.',
      'I look forward to bringing that approach into your classroom.',
    ],
  },
} as const satisfies IntroductionMedia;
