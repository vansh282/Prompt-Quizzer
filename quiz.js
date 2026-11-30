const quizQuestions = [
    {
        question: "Which HTML tag is used to create a table row?",
        answer: "tr"
    },
    {
        question: "Which CSS property is used to change the background color?",
        answer: "background-color"
    },
    {
        question: "Which JavaScript method is used to select an element by its ID?",
        answer: "getelementbyid"
    },
    {
        question: "Which HTML tag is used to create an ordered list?",
        answer: "ol"
    },
    {
        question: "Which CSS property is used to make text bold?",
        answer: "font-weight"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        let answer = prompt(quizQuestions[i].question);

        if (answer.toLowerCase().trim() === quizQuestions[i].answer) {
            alert("Correct Answer!");
            score++;
        } else {
            alert("Wrong Answer! Correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed! Your Score: " + score + "/" + quizQuestions.length);
}

runQuiz();