/**
 * An online exam has students and questions.
 * Tasks:
 * 1. Calculate each student's score (each correct answer get 25 points)
 * 2. Determine each student's correct answer, exp: [{student:"Andi", correct:0, wrong: 4}]
 * 3. Calculate the average score for each category.
 * 4. Generate final exam analytics
 * expeced result: {
        totalStudents: 3,
        averageScore: 66.67,
        highestScore: 100,
        lowestScore: 50,
        passedStudents: 1,
        failedStudents: 2,
        passRate: 33.33
    }
 */
type Question = {
    id: number;
    question: string;
    correctAnswer: string;
    category: string;
};

type Answer = {
    questionId: number;
    answer: string;
};

type Submission = {
    student: string;
    answers: Answer[];
};

const questions: Question[] = [
    {
        id: 1,
        question: "What is TypeScript?",
        correctAnswer: "A",
        category: "TypeScript",
    },
    {
        id: 2,
        question: "Which method transforms an array?",
        correctAnswer: "B",
        category: "Array",
    },
    {
        id: 3,
        question: "Which method filters an array?",
        correctAnswer: "C",
        category: "Array",
    },
    {
        id: 4,
        question: "What does reduce() do?",
        correctAnswer: "D",
        category: "Array",
    },
];

const submissions: Submission[] = [
    {
        student: "Andi",
        answers: [
            { questionId: 1, answer: "A" },
            { questionId: 2, answer: "B" },
            { questionId: 3, answer: "C" },
            { questionId: 4, answer: "D" },
        ],
    },
    {
        student: "Budi",
        answers: [
            { questionId: 1, answer: "B" },
            { questionId: 2, answer: "B" },
            { questionId: 3, answer: "A" },
            { questionId: 4, answer: "D" },
        ],
    },
    {
        student: "Citra",
        answers: [
            { questionId: 1, answer: "A" },
            { questionId: 2, answer: "C" },
            { questionId: 3, answer: "C" },
            { questionId: 4, answer: "B" },
        ],
    },
];

const POINTS_PER_CORRECT_ANSWER = 25;
const PASSING_SCORE = 75;

function round(value: number): number {
    return Math.round(value * 100) / 100;
}

function isCorrect(answer: Answer): boolean {
    const question = questions.find((q) => q.id === answer.questionId);
    return question !== undefined && question.correctAnswer === answer.answer;
}

const studentResults = submissions.map((submission) => {
    const correct = submission.answers.filter(isCorrect).length;
    const wrong = submission.answers.length - correct;
    const score = correct * POINTS_PER_CORRECT_ANSWER;
    return { student: submission.student, correct: correct, wrong: wrong, score: score };
});

const studentScores = studentResults.map((result) => {
    return { student: result.student, score: result.score };
});

const studentAnswerSummary = studentResults.map((result) => {
    return { student: result.student, correct: result.correct, wrong: result.wrong };
});

const categories = questions
    .map((question) => question.category)
    .filter((category, index, list) => list.indexOf(category) === index);

const categoryAverages = categories.map((category) => {
    const categoryQuestions = questions.filter((question) => question.category === category);

    const percentages = submissions.map((submission) => {
        const correct = submission.answers.filter((answer) => {
            const question = categoryQuestions.find((q) => q.id === answer.questionId);
            return question !== undefined && isCorrect(answer);
        }).length;
        return (correct / categoryQuestions.length) * 100;
    });

    const total = percentages.reduce((sum, value) => sum + value, 0);
    return { category: category, averageScore: round(total / percentages.length) };
});

const allScores = studentResults.map((result) => result.score);
const totalStudents = studentResults.length;
const passedStudents = allScores.filter((score) => score >= PASSING_SCORE).length;
const failedStudents = totalStudents - passedStudents;

const analytics = {
    totalStudents: totalStudents,
    averageScore: round(allScores.reduce((sum, score) => sum + score, 0) / totalStudents),
    highestScore: Math.max(...allScores),
    lowestScore: Math.min(...allScores),
    passedStudents: passedStudents,
    failedStudents: failedStudents,
    passRate: round((passedStudents / totalStudents) * 100),
};

console.log("Student Scores:", studentScores);
console.log("Student Answer Summary:", studentAnswerSummary);
console.log("Category Averages:", categoryAverages);
console.log("Exam Analytics:", analytics);

