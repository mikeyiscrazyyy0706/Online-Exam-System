// ==================================================
// CANDIDATE NAME SETUP
// ==================================================

// Get elements from the candidate screen.

const candidateScreen = document.getElementById("candidateScreen");

const candidateInput = document.getElementById("candidateInput");

const startExamButton = document.getElementById("startExamButton");

const nameError = document.getElementById("nameError");

// Get elements from the exam header.

const examApplication = document.getElementById("examApplication");

const candidateName = document.getElementById("candidateName");

const candidateAvatar = document.getElementById("candidateAvatar");

// ==================================================
// START EXAM WITH CANDIDATE NAME
// ==================================================

startExamButton.addEventListener("click", function () {
  const name = candidateInput.value.trim();

  // Check if the user entered a name.

  if (name === "") {
    candidateInput.classList.add("error");

    nameError.classList.add("show");

    candidateInput.focus();

    return;
  }

  // Remove error if the name is valid.

  candidateInput.classList.remove("error");

  nameError.classList.remove("show");

  // Save the name in the browser.

  localStorage.setItem("candidateName", name);

  // Display the candidate name.

  showCandidateName(name);

  // Hide name screen.

  candidateScreen.classList.add("hidden");

  // Show exam application.

  examApplication.classList.remove("hidden");

  // Start the examination.

  startExam();
});

// ==================================================
// ENTER KEY SUPPORT
// ==================================================

candidateInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    startExamButton.click();
  }
});

// ==================================================
// DISPLAY CANDIDATE NAME
// ==================================================

function showCandidateName(name) {
  candidateName.textContent = name;

  // Generate initials for avatar.

  const initials = getInitials(name);

  candidateAvatar.textContent = initials;
}

// ==================================================
// CREATE INITIALS
// ==================================================

function getInitials(name) {
  const words = name.split(" ").filter(function (word) {
    return word.length > 0;
  });

  // If user entered only one name.

  if (words.length === 1) {
    return words[0].charAt(0).toUpperCase();
  }

  // First letter of first name
  // + first letter of last name.

  return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
}

// ==================================================
// START EXAM
// ==================================================

function startExam() {
  // Restore previous progress if available.

  restoreExamProgress();

  // Show first/current question.

  displayQuestion();

  // Update timer.

  updateTimer();

  // Start countdown.

  startTimer();
}

// ==================================================
// 1. QUESTIONS
// ==================================================

// These are the 20 basic programming questions
// used in our examination.

const questions = [
  {
    question: "What is a variable in programming?",

    options: [
      "A type of error",
      "A named storage location for data",
      "A programming language",
      "A loop",
    ],

    answer: 1,
  },

  {
    question:
      "Which statement is commonly used to make a decision in programming?",

    options: ["if", "print", "loop", "input"],

    answer: 0,
  },

  {
    question: "What is the main purpose of a loop?",

    options: [
      "Store data permanently",
      "Repeat a block of code",
      "Create a database",
      "Stop a program",
    ],

    answer: 1,
  },

  {
    question: "Which data type is generally used to store whole numbers?",

    options: ["Integer", "String", "Boolean", "Character"],

    answer: 0,
  },

  {
    question: "What does an algorithm describe?",

    options: [
      "A computer's hardware",
      "A step-by-step solution to a problem",
      "A database",
      "An operating system",
    ],

    answer: 1,
  },

  {
    question: "What is debugging?",

    options: [
      "Writing documentation",
      "Finding and fixing errors in a program",
      "Installing software",
      "Creating variables",
    ],

    answer: 1,
  },

  {
    question: "What is a function?",

    options: [
      "A reusable block of code that performs a task",
      "A hardware device",
      "A type of database",
      "A compiler",
    ],

    answer: 0,
  },

  {
    question:
      "Which symbol is commonly used for assignment in many programming languages?",

    options: ["==", "=", "!=", ">="],

    answer: 1,
  },

  {
    question: "What does == generally mean in programming?",

    options: ["Assignment", "Addition", "Comparison for equality", "Division"],

    answer: 2,
  },

  {
    question: "What is an array?",

    options: [
      "A collection of related elements stored under one name",
      "A loop",
      "An error",
      "A function",
    ],

    answer: 0,
  },

  {
    question:
      "Which language is widely used for system programming and commonly uses a main() function?",

    options: ["HTML", "C", "CSS", "SQL"],

    answer: 1,
  },

  {
    question:
      "In C, which function is commonly used to display output on the screen?",

    options: ["scanf()", "printf()", "input()", "display()"],

    answer: 1,
  },

  {
    question:
      "In C, which function is commonly used to take formatted input from the user?",

    options: ["printf()", "scanf()", "read()", "input()"],

    answer: 1,
  },

  {
    question: "What is the correct way to declare an integer variable in C?",

    options: ["integer age;", "int age;", "number age;", "age int;"],

    answer: 1,
  },

  {
    question: "What will 5 + 3 produce in a programming expression?",

    options: ["2", "8", "15", "53"],

    answer: 1,
  },

  {
    question: "What is an infinite loop?",

    options: [
      "A loop that runs exactly once",
      "A loop that never terminates",
      "A loop containing an error",
      "A loop with no condition",
    ],

    answer: 1,
  },

  {
    question: "What is the purpose of comments in source code?",

    options: [
      "To explain code to humans",
      "To increase program speed",
      "To store user data",
      "To compile the program",
    ],

    answer: 0,
  },

  {
    question: "Which of these is an example of a logical operator?",

    options: ["&&", "+", "=", "%"],

    answer: 0,
  },

  {
    question: 'What is the output of this C code? printf("%d", 10 > 5);',

    options: ["0", "1", "5", "10"],

    answer: 1,
  },

  {
    question: "What does a compiler generally do?",

    options: [
      "Converts source code into a form that can be executed",
      "Creates hardware",
      "Deletes source code",
      "Connects to the internet",
    ],

    answer: 0,
  },
];

// ==================================================
// 2. EXAM VARIABLES
// ==================================================

// Current question number.

let currentQuestion = 0;

// Store the selected answer for each question.
//
// Example:
// answers[0] = 1
//
// means the user selected option 2
// for question 1.

let answers = new Array(questions.length).fill(null);

// Store questions marked for review.

let markedForReview = new Array(questions.length).fill(false);

// Exam timer.
//
// 20 minutes = 1200 seconds.

let timeRemaining = 20 * 60;

let timerInterval = null;

// Used to stop multiple submissions.

let examSubmitted = false;

// ==================================================
// 3. GET HTML ELEMENTS
// ==================================================

const questionNumber = document.getElementById("questionNumber");

const questionText = document.getElementById("questionText");

const optionsContainer = document.getElementById("optionsContainer");

const previousButton = document.getElementById("previousButton");

const nextButton = document.getElementById("nextButton");

const markReviewButton = document.getElementById("markReviewButton");

const reviewLabel = document.getElementById("reviewLabel");

const questionPalette = document.getElementById("questionPalette");

const progressText = document.getElementById("progressText");

const progressBar = document.getElementById("progressBar");

const timer = document.getElementById("timer");

const timerBox = document.querySelector(".timer-box");

const submitButton = document.getElementById("submitButton");

// Modal

const submitModal = document.getElementById("submitModal");

const modalAnswered = document.getElementById("modalAnswered");

const closeModal = document.getElementById("closeModal");

const cancelSubmit = document.getElementById("cancelSubmit");

const confirmSubmit = document.getElementById("confirmSubmit");

// Result screen

const resultScreen = document.getElementById("resultScreen");

const percentageResult = document.getElementById("percentageResult");

const totalQuestionsResult = document.getElementById("totalQuestionsResult");

const attemptedResult = document.getElementById("attemptedResult");

const correctResult = document.getElementById("correctResult");

const wrongResult = document.getElementById("wrongResult");

const unansweredResult = document.getElementById("unansweredResult");

const performanceTitle = document.getElementById("performanceTitle");

const performanceMessage = document.getElementById("performanceMessage");

const answerReviewContainer = document.getElementById("answerReviewContainer");

const reviewCount = document.getElementById("reviewCount");

const restartExamButton = document.getElementById("restartExamButton");

const backHomeButton = document.getElementById("backHomeButton");

const toast = document.getElementById("toast");

// ==================================================
// 4. DISPLAY QUESTION
// ==================================================

function displayQuestion() {
  const question = questions[currentQuestion];

  // Display question number.

  questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

  // Display question text.

  questionText.textContent = question.question;

  // Remove old options.

  optionsContainer.innerHTML = "";

  // Create each option.

  question.options.forEach(function (option, index) {
    const optionButton = document.createElement("button");

    optionButton.className = "option";

    // If the user already selected
    // this option, show it as selected.

    if (answers[currentQuestion] === index) {
      optionButton.classList.add("selected");
    }

    // Option letter.

    const letter = document.createElement("span");

    letter.className = "option-letter";

    letter.textContent = String.fromCharCode(65 + index);

    // Option text.

    const text = document.createElement("span");

    text.className = "option-text";

    text.textContent = option;

    optionButton.appendChild(letter);

    optionButton.appendChild(text);

    // When option is clicked.

    optionButton.addEventListener("click", function () {
      selectAnswer(index);
    });

    optionsContainer.appendChild(optionButton);
  });

  // Update navigation buttons.

  previousButton.disabled = currentQuestion === 0;

  if (currentQuestion === questions.length - 1) {
    nextButton.textContent = "Finish Review →";
  } else {
    nextButton.textContent = "Next →";
  }

  // Update review button.

  if (markedForReview[currentQuestion]) {
    markReviewButton.classList.add("active");

    markReviewButton.textContent = "★ Marked for Review";

    reviewLabel.classList.remove("hidden");
  } else {
    markReviewButton.classList.remove("active");

    markReviewButton.textContent = "☆ Mark for Review";

    reviewLabel.classList.add("hidden");
  }

  updateProgress();

  createQuestionPalette();
}

// ==================================================
// 5. SELECT ANSWER
// ==================================================

function selectAnswer(answerIndex) {
  answers[currentQuestion] = answerIndex;

  // Update the page immediately.

  displayQuestion();

  saveExamProgress();
}

// ==================================================
// 6. MARK FOR REVIEW
// ==================================================

function toggleReview() {
  markedForReview[currentQuestion] = !markedForReview[currentQuestion];

  displayQuestion();

  saveExamProgress();
}

// ==================================================
// 7. QUESTION NAVIGATION
// ==================================================

function goToNextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;

    displayQuestion();
  } else {
    // On the last question,
    // show the submit confirmation.

    openSubmitModal();
  }
}

function goToPreviousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;

    displayQuestion();
  }
}

// ==================================================
// 8. QUESTION PALETTE
// ==================================================

function createQuestionPalette() {
  questionPalette.innerHTML = "";

  questions.forEach(function (question, index) {
    const button = document.createElement("button");

    button.className = "palette-button";

    button.textContent = index + 1;

    // Show answered question.

    if (answers[index] !== null) {
      button.classList.add("answered");
    }

    // Show marked question.

    if (markedForReview[index]) {
      button.classList.add("review");
    }

    // Show current question.

    if (index === currentQuestion) {
      button.classList.add("current");
    }

    button.addEventListener("click", function () {
      currentQuestion = index;

      displayQuestion();
    });

    questionPalette.appendChild(button);
  });
}

// ==================================================
// 9. UPDATE PROGRESS
// ==================================================

function updateProgress() {
  let answeredCount = 0;

  answers.forEach(function (answer) {
    if (answer !== null) {
      answeredCount++;
    }
  });

  progressText.textContent = `${answeredCount} / ${questions.length} answered`;

  const percentage = (answeredCount / questions.length) * 100;

  progressBar.style.width = `${percentage}%`;
}

// ==================================================
// 10. TIMER
// ==================================================

function startTimer() {
  timerInterval = setInterval(function () {
    timeRemaining--;

    updateTimer();

    // Automatically submit
    // when time reaches zero.

    if (timeRemaining <= 0) {
      clearInterval(timerInterval);

      submitExam(true);
    }
  }, 1000);
}

function updateTimer() {
  const minutes = Math.floor(timeRemaining / 60);

  const seconds = timeRemaining % 60;

  timer.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  // Warning when less than 5 minutes.

  if (timeRemaining <= 300 && timeRemaining > 60) {
    timerBox.classList.add("warning");

    timerBox.classList.remove("danger");
  }

  // Danger when less than 1 minute.

  if (timeRemaining <= 60) {
    timerBox.classList.remove("warning");

    timerBox.classList.add("danger");
  }
}

// ==================================================
// 11. SUBMIT MODAL
// ==================================================

function openSubmitModal() {
  let answeredCount = 0;

  answers.forEach(function (answer) {
    if (answer !== null) {
      answeredCount++;
    }
  });

  modalAnswered.textContent = answeredCount;

  submitModal.classList.remove("hidden");
}

function closeSubmitModal() {
  submitModal.classList.add("hidden");
}

// ==================================================
// 12. CALCULATE RESULT
// ==================================================

function calculateResult() {
  let correct = 0;

  let attempted = 0;

  answers.forEach(function (answer, index) {
    // null means the question
    // was not attempted.

    if (answer !== null) {
      attempted++;
    }

    // Check whether selected answer
    // matches the correct answer.

    if (answer === questions[index].answer) {
      correct++;
    }
  });

  const unanswered = questions.length - attempted;

  const wrong = attempted - correct;

  // Percentage is based on
  // total number of questions.

  const percentage = (correct / questions.length) * 100;

  return {
    correct,
    attempted,
    unanswered,
    wrong,
    percentage,
  };
}

// ==================================================
// 13. SUBMIT EXAM
// ==================================================

function submitExam(automaticSubmit = false) {
  if (examSubmitted) {
    return;
  }

  examSubmitted = true;

  clearInterval(timerInterval);

  // Calculate result.

  const result = calculateResult();

  // Display result.

  displayResult(result);

  // Remove saved progress.

  localStorage.removeItem("collegeExamProgress");

  if (automaticSubmit) {
    showToast("Time is over. Your exam was submitted automatically.");
  }
}

// ==================================================
// 14. DISPLAY RESULT
// ==================================================

function displayResult(result) {
  // Hide exam screen.

  document.body.style.overflow = "hidden";

  // Display result screen.

  resultScreen.classList.remove("hidden");

  // Basic numbers.

  percentageResult.textContent = `${result.percentage.toFixed(0)}%`;

  totalQuestionsResult.textContent = questions.length;

  attemptedResult.textContent = result.attempted;

  correctResult.textContent = result.correct;

  wrongResult.textContent = result.wrong;

  unansweredResult.textContent = result.unanswered;

  reviewCount.textContent = `${questions.length} Questions`;

  // Performance message.

  setPerformanceMessage(result.percentage);

  // Question-wise review.

  createAnswerReview();
}

// ==================================================
// 15. PERFORMANCE MESSAGE
// ==================================================

function setPerformanceMessage(percentage) {
  if (percentage >= 90) {
    performanceTitle.textContent = "Excellent performance!";

    performanceMessage.textContent =
      "Outstanding work. Your programming fundamentals are very strong.";
  } else if (percentage >= 75) {
    performanceTitle.textContent = "Great job!";

    performanceMessage.textContent =
      "You have a good understanding of the programming fundamentals.";
  } else if (percentage >= 50) {
    performanceTitle.textContent = "Good effort!";

    performanceMessage.textContent =
      "You have a basic understanding. Keep practicing to improve further.";
  } else {
    performanceTitle.textContent = "Keep practicing!";

    performanceMessage.textContent =
      "Review the fundamentals and practice more questions to improve your score.";
  }
}

// ==================================================
// 16. QUESTION-WISE RESULT
// ==================================================

function createAnswerReview() {
  answerReviewContainer.innerHTML = "";

  questions.forEach(function (question, index) {
    const userAnswer = answers[index];

    const correctAnswer = question.answer;

    const resultCard = document.createElement("div");

    let status = "";

    let statusText = "";

    // Determine question result.

    if (userAnswer === null) {
      status = "unanswered";

      statusText = "Unanswered";
    } else if (userAnswer === correctAnswer) {
      status = "correct";

      statusText = "Correct";
    } else {
      status = "wrong";

      statusText = "Wrong";
    }

    resultCard.className = `result-question ${status}`;

    // User's answer text.

    const userAnswerText =
      userAnswer === null ? "Not Attempted" : question.options[userAnswer];

    // Correct answer text.

    const correctAnswerText = question.options[correctAnswer];

    resultCard.innerHTML = `

                <div class="result-question-top">

                    <span class="result-question-number">
                        QUESTION ${index + 1}
                    </span>

                    <span class="result-status ${status}">
                        ${statusText}
                    </span>

                </div>


                <h3>
                    ${question.question}
                </h3>


                <div class="answer-row">

                    <span>
                        Your Answer
                    </span>

                    <strong>
                        ${userAnswerText}
                    </strong>

                </div>


                <div class="answer-row">

                    <span>
                        Correct Answer
                    </span>

                    <strong class="correct-answer">
                        ${correctAnswerText}
                    </strong>

                </div>

            `;

    answerReviewContainer.appendChild(resultCard);
  });
}

// ==================================================
// 17. SAVE EXAM PROGRESS
// ==================================================

// This saves the current answers in the browser.
//
// If the page accidentally refreshes,
// the answers can be restored.

function saveExamProgress() {
  const examData = {
    currentQuestion,

    answers,

    markedForReview,

    timeRemaining,
  };

  localStorage.setItem(
    "collegeExamProgress",

    JSON.stringify(examData),
  );
}

// ==================================================
// 18. RESTORE EXAM PROGRESS
// ==================================================

function restoreExamProgress() {
  const savedData = localStorage.getItem("collegeExamProgress");

  if (!savedData) {
    return;
  }

  try {
    const examData = JSON.parse(savedData);

    // Restore answers.

    if (examData.answers) {
      answers = examData.answers;
    }

    // Restore review marks.

    if (examData.markedForReview) {
      markedForReview = examData.markedForReview;
    }

    // Restore current question.

    if (typeof examData.currentQuestion === "number") {
      currentQuestion = examData.currentQuestion;
    }

    // Restore timer.

    if (typeof examData.timeRemaining === "number") {
      timeRemaining = examData.timeRemaining;
    }

    showToast("Your previous exam progress was restored.");
  } catch (error) {
    // If saved data is corrupted,
    // start a fresh exam.

    localStorage.removeItem("collegeExamProgress");
  }
}

// ==================================================
// 19. RESTART EXAM
// ==================================================

restartExamButton.addEventListener("click", function () {
  const shouldRestart = confirm("Start the examination again?");

  if (!shouldRestart) {
    return;
  }

  localStorage.removeItem("collegeExamProgress");

  window.location.reload();
});

// ==================================================
// BACK TO HOME BUTTON
// ==================================================


backHomeButton.addEventListener(
    "click",
    function() {

        // Remove the previous candidate name.
        localStorage.removeItem("candidateName");


        // Hide the result screen.
        resultScreen.classList.add("hidden");


        // Show the candidate name screen.
        candidateScreen.classList.remove(
            "hidden"
        );


        // Clear the old name.
        candidateInput.value = "";


        // Remove old error styling.
        candidateInput.classList.remove(
            "error"
        );

        nameError.classList.remove(
            "show"
        );


        // Put cursor in the name field.
        candidateInput.focus();

    }
);

// ==================================================
// 21. BUTTON EVENTS
// ==================================================

nextButton.addEventListener("click", goToNextQuestion);

previousButton.addEventListener("click", goToPreviousQuestion);

markReviewButton.addEventListener("click", toggleReview);

submitButton.addEventListener("click", openSubmitModal);

closeModal.addEventListener("click", closeSubmitModal);

cancelSubmit.addEventListener("click", closeSubmitModal);

confirmSubmit.addEventListener("click", function () {
  closeSubmitModal();

  submitExam(false);
});

// ==================================================
// 22. CLOSE MODAL WHEN CLICKING OUTSIDE
// ==================================================

submitModal.addEventListener("click", function (event) {
  if (event.target === submitModal) {
    closeSubmitModal();
  }
});

// ==================================================
// 23. PREVENT ACCIDENTAL PAGE LEAVING
// ==================================================

window.addEventListener("beforeunload", function (event) {
  // Don't show this warning after
  // the exam has already been submitted.

  if (examSubmitted) {
    return;
  }

  // If the user has answered at least
  // one question, show browser warning.

  const hasAnswers = answers.some(function (answer) {
    return answer !== null;
  });

  if (hasAnswers) {
    event.preventDefault();

    event.returnValue = "";
  }
});
