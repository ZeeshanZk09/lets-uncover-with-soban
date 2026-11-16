import type { Quiz, QuizQuestion, QuizAttempt } from "@/types";

export const QUIZZES: Quiz[] = [
  {
    id: "quiz-1",
    courseId: "crs-1",
    lessonId: "les-4-3",
    title: "Client Hunting Final Assessment",
    description: "Test your understanding of client acquisition, proposals, and outreach.",
    questionCount: 5,
    timeLimit: 20,
    passingScore: 70,
    attemptsAllowed: 3,
  },
  {
    id: "quiz-2",
    courseId: "crs-2",
    lessonId: "les-2-10",
    title: "Google Ads Final Assessment",
    description: "Validate your Google Ads campaign setup and optimization knowledge.",
    questionCount: 6,
    timeLimit: 25,
    passingScore: 70,
    attemptsAllowed: 3,
  },
  {
    id: "quiz-3",
    courseId: "crs-3",
    lessonId: "les-3-9",
    title: "Email Marketing Final Assessment",
    description: "Check your grasp of list building, copywriting, and automation.",
    questionCount: 5,
    timeLimit: 15,
    passingScore: 70,
    attemptsAllowed: 3,
  },
  {
    id: "quiz-4",
    courseId: "crs-4",
    lessonId: "les-4-8",
    title: "Thumbnail Design Final Assessment",
    description: "Review thumbnail principles and AI workflow knowledge.",
    questionCount: 4,
    timeLimit: 10,
    passingScore: 70,
    attemptsAllowed: 3,
  },
  {
    id: "quiz-5",
    courseId: "crs-6",
    lessonId: "les-6-9",
    title: "Fiverr Methodology Final Assessment",
    description: "Confirm your Fiverr gig optimization and order management skills.",
    questionCount: 5,
    timeLimit: 15,
    passingScore: 70,
    attemptsAllowed: 3,
  },
  {
    id: "quiz-6",
    courseId: "crs-7",
    lessonId: "les-7-11",
    title: "YouTube Business Final Assessment",
    description: "Test your channel setup, production, and monetization knowledge.",
    questionCount: 6,
    timeLimit: 20,
    passingScore: 70,
    attemptsAllowed: 3,
  },
  {
    id: "quiz-7",
    courseId: "crs-8",
    lessonId: "les-8-10",
    title: "Shopify Setup Final Assessment",
    description: "Validate your store setup, products, and operations knowledge.",
    questionCount: 5,
    timeLimit: 15,
    passingScore: 70,
    attemptsAllowed: 3,
  },
  {
    id: "quiz-8",
    courseId: "crs-9",
    lessonId: "les-9-10",
    title: "WordPress Setup Final Assessment",
    description: "Review WordPress installation, themes, and maintenance basics.",
    questionCount: 5,
    timeLimit: 15,
    passingScore: 70,
    attemptsAllowed: 3,
  },
  {
    id: "quiz-9",
    courseId: "crs-10",
    lessonId: "les-10-9",
    title: "SEO Content Strategy Final Assessment",
    description: "Confirm your understanding of intent, clusters, and on-page SEO.",
    questionCount: 6,
    timeLimit: 20,
    passingScore: 70,
    attemptsAllowed: 3,
  },
  {
    id: "quiz-10",
    courseId: "crs-11",
    lessonId: "les-11-7",
    title: "AI and Automation Final Assessment",
    description: "Review prompt engineering and workflow automation concepts.",
    questionCount: 5,
    timeLimit: 15,
    passingScore: 70,
    attemptsAllowed: 3,
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "qq-1",
    quizId: "quiz-1",
    question: "What is the most important element of a freelance profile?",
    type: "multiple-choice",
    options: [
      "A long list of every skill you have",
      "A clear niche and results-focused summary",
      "Only your education history",
      "A generic bio that fits all clients",
    ],
    correctAnswerIndex: 1,
    points: 1,
  },
  {
    id: "qq-2",
    quizId: "quiz-1",
    question: "Which section of a proposal should grab the client's attention first?",
    type: "multiple-choice",
    options: [
      "Your hourly rate",
      "The opening line that references the client's problem",
      "Your portfolio",
      "Your terms and conditions",
    ],
    correctAnswerIndex: 1,
    points: 1,
  },
  {
    id: "qq-3",
    quizId: "quiz-1",
    question: "Cold outreach works best when it is:",
    type: "multiple-choice",
    options: [
      "Sent to as many people as possible with the same message",
      "Personalized and relevant to the recipient",
      "Only about your own achievements",
      "Sent without a subject line",
    ],
    correctAnswerIndex: 1,
    points: 1,
  },
  {
    id: "qq-4",
    quizId: "quiz-2",
    question: "Which match type shows your ad for closely related searches?",
    type: "multiple-choice",
    options: ["Broad match", "Phrase match", "Exact match", "Negative match"],
    correctAnswerIndex: 1,
    points: 1,
  },
  {
    id: "qq-5",
    quizId: "quiz-2",
    question: "Conversion tracking is used to:",
    type: "multiple-choice",
    options: [
      "Count ad impressions",
      "Measure valuable actions after a click",
      "Write ad copy automatically",
      "Choose keywords for you",
    ],
    correctAnswerIndex: 1,
    points: 1,
  },
  {
    id: "qq-6",
    quizId: "quiz-3",
    question: "A lead magnet is used to:",
    type: "multiple-choice",
    options: [
      "Charge subscribers a fee",
      "Attract email signups by offering value",
      "Replace a welcome email",
      "Delete inactive subscribers",
    ],
    correctAnswerIndex: 1,
    points: 1,
  },
  {
    id: "qq-7",
    quizId: "quiz-3",
    question: "Segmentation means:",
    type: "multiple-choice",
    options: [
      "Sending the same email to everyone",
      "Grouping subscribers by interest or behavior",
      "Buying an email list",
      "Sending emails daily",
    ],
    correctAnswerIndex: 1,
    points: 1,
  },
  {
    id: "qq-8",
    quizId: "quiz-4",
    question: "Which color principle helps a thumbnail stand out?",
    type: "multiple-choice",
    options: [
      "Using as many colors as possible",
      "High contrast between subject and background",
      "Using only grayscale",
      "Matching the YouTube logo exactly",
    ],
    correctAnswerIndex: 1,
    points: 1,
  },
  {
    id: "qq-9",
    quizId: "quiz-4",
    question: "AI image generators are best used in thumbnails for:",
    type: "multiple-choice",
    options: [
      "Replacing your face entirely",
      "Generating backgrounds and supporting elements",
      "Writing the video title",
      "Uploading the video",
    ],
    correctAnswerIndex: 1,
    points: 1,
  },
  {
    id: "qq-10",
    quizId: "quiz-5",
    question: "Fiverr gig ranking is influenced by:",
    type: "multiple-choice",
    options: [
      "Only the price you charge",
      "Relevance, performance, and buyer satisfaction",
      "How long you've been asleep",
      "The number of categories you select",
    ],
    correctAnswerIndex: 1,
    points: 1,
  },
];

export const QUIZ_ATTEMPTS: QuizAttempt[] = [
  {
    id: "qa-1",
    quizId: "quiz-1",
    studentId: "std-1",
    score: 4,
    total: 5,
    passed: true,
    startedAt: "2024-02-20T10:00:00",
    completedAt: "2024-02-20T10:18:00",
  },
  {
    id: "qa-2",
    quizId: "quiz-2",
    studentId: "std-2",
    score: 5,
    total: 6,
    passed: true,
    startedAt: "2024-03-05T11:00:00",
    completedAt: "2024-03-05T11:25:00",
  },
  {
    id: "qa-3",
    quizId: "quiz-6",
    studentId: "std-3",
    score: 3,
    total: 6,
    passed: false,
    startedAt: "2024-06-20T14:00:00",
    completedAt: "2024-06-20T14:20:00",
  },
];

export function getQuizById(id: string) {
  return QUIZZES.find((q) => q.id === id) ?? null;
}

export function getQuizByCourseId(courseId: string) {
  return QUIZZES.find((q) => q.courseId === courseId) ?? null;
}

export function getQuizByLessonId(lessonId: string) {
  return QUIZZES.find((q) => q.lessonId === lessonId) ?? null;
}

export function getQuestionsForQuiz(quizId: string) {
  return QUIZ_QUESTIONS.filter((q) => q.quizId === quizId);
}

export function getAttemptsForQuiz(quizId: string) {
  return QUIZ_ATTEMPTS.filter((a) => a.quizId === quizId);
}

export function getAttemptsForStudentAndQuiz(studentId: string, quizId: string) {
  return QUIZ_ATTEMPTS.filter(
    (a) => a.studentId === studentId && a.quizId === quizId,
  );
}
