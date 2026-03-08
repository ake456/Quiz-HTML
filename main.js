const questions = [
  {
    question: "ما العنصر المستخدم لانشاء فقرة نصية في HTML؟",
    answers: [
      { text: "h1", correct: false },
      { text: "p", correct: true },
      { text: "span", correct: false },
      { text: "div", correct: false },
    ],
  },
  {
    question: "اي وسم يستخدم لاضافة رابط تشعبي؟",
    answers: [
      { text: "link", correct: false },
      { text: "herf", correct: false },
      { text: "url", correct: false },
      { text: "a", correct: true },
    ],
  },
  {
    question: "ما العنصر الصحيح لادراج صورة في HTML؟",
    answers: [
      { text: "img", correct: true },
      { text: "input", correct: false },
      { text: "src", correct: false },
      { text: "pic", correct: false },
    ],
  },
  {
    question: "أي من التالي يستخدم لانشاء قائمة غير مرتبة؟",
    answers: [
      { text: "list", correct: false },
      { text: "ol", correct: false },
      { text: "ul", correct: true },
      { text: "li", correct: false },
    ],
  },
  {
    question: "ما العنصر المستخدم لاتعريف العنوان الرئيسي في الصفحة؟",
    answers: [
      { text: "header", correct: false },
      { text: "title", correct: false },
      { text: "head", correct: false },
      { text: "h1", correct: true },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});
startQuiz();
