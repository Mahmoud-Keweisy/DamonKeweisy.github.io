/**
 * Mahmoud's introduction film. He calls himself Damon in it, which the caption explains.
 * Each line is what he says, word for word, with the second at which every word starts.
 * The first line is also the quotation shown before the film plays.
 */
export const film = {
  approved: true,
  video: '/media/introduction.mp4',
  captions: '/media/introduction.en-GB.vtt',
  still: '/media/introduction-still',
  alt: 'Mahmoud speaking to the camera in a panelled room hung with framed prints and a gilt mirror',
  caption: 'Mahmoud Keweisy, who introduces himself here as Damon',
  width: 1024,
  height: 576,
  duration: '1 min 19 s',
  sha256: {
    video: 'f82d9375a525a4e68a5bd67737b3a0a8e1d291500a75c7dbdfe0c23d8bf07769',
    captions: 'a699ea6a3ce22d57eab04edce5e46e2c9dfcb7df37ba56e4add134945a7b7263',
  },
  lines: [
    {
      text: 'Good teaching is not only about teaching English. It is about making students confident enough to use it.',
      starts: [
        1.6, 1.8, 2.0, 2.2, 2.4, 2.6, 2.8, 3.2, 4.1, 4.2, 4.4, 4.6, 5.1, 5.5, 6.1, 6.7, 7.0, 7.2,
      ],
    },
    {
      text: 'I am Damon, an English teacher specialising in British English, pronunciation and communication.',
      starts: [7.9, 8.0, 8.3, 9.3, 9.5, 9.9, 10.5, 11.2, 11.8, 12.2, 12.8, 14.0, 14.5],
    },
    {
      text: 'I work with young learners and secondary students, helping them develop their speaking, vocabulary, pronunciation and indeed confidence in real communication.',
      starts: [
        15.9, 16.1, 16.5, 17.0, 17.4, 17.7, 18.0, 18.5, 19.6, 19.8, 20.1, 20.4, 20.8, 21.5, 22.6,
        23.3, 23.6, 24.3, 24.6, 24.8, 25.5,
      ],
    },
    {
      text: 'My lessons are structured, interactive and student-centred.',
      starts: [26.7, 27.0, 27.4, 27.8, 28.9, 29.8, 30.3],
    },
    {
      text: 'I focus on clear explanations, purposeful speaking practice and activities that keep students actively involved rather than simply listening to the teacher.',
      starts: [
        31.8, 32.1, 32.4, 32.9, 33.4, 34.6, 35.2, 35.7, 36.7, 37.5, 37.9, 38.6, 39.0, 39.6, 40.2,
        40.9, 41.2, 41.6, 42.7, 43.1, 43.3, 43.5,
      ],
    },
    {
      text: 'As a British English speaker, I also place strong emphasis on accurate pronunciation, natural speech and clear communication.',
      starts: [
        45.3, 45.4, 45.6, 45.9, 46.2, 47.1, 47.3, 47.9, 48.3, 48.8, 49.4, 49.9, 51.2, 52.5, 52.8,
        53.7, 54.2, 54.8,
      ],
    },
    {
      text: 'My goal is simple: students should leave the classroom not only knowing more English, but feeling more confident using it.',
      starts: [
        56.5, 56.7, 56.9, 57.1, 58.3, 58.9, 59.5, 59.7, 60.0, 60.3, 60.6, 61.0, 61.2, 61.5, 62.1,
        62.4, 62.7, 63.2, 64.0, 64.2,
      ],
    },
    {
      text: 'I am currently open for teaching opportunities in schools, international schools and British curriculum schools.',
      starts: [
        65.9, 66.0, 66.3, 66.7, 67.0, 67.2, 67.7, 68.5, 69.0, 69.7, 70.1, 71.1, 72.1, 72.4, 72.8,
      ],
    },
    {
      text: 'I look forward to bringing that approach into your classroom.',
      starts: [73.6, 73.7, 74.1, 74.3, 74.7, 75.7, 76.2, 76.9, 77.1, 77.5],
    },
  ],
} as const;
