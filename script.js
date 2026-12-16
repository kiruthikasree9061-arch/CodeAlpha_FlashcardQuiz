let flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    }
];

let currentIndex = 0;

const question = document.getElementById("question");
const answer = document.getElementById("answer");

const showAnswer = document.getElementById("showAnswer");
const next = document.getElementById("next");
const previous = document.getElementById("previous");

const newQuestion = document.getElementById("newQuestion");
const newAnswer = document.getElementById("newAnswer");

const addCard = document.getElementById("addCard");
const editCard = document.getElementById("editCard");
const deleteCard = document.getElementById("deleteCard");

function displayCard() {
    question.textContent = flashcards[currentIndex].question;
    answer.textContent = "Click Show Answer";
    answer.style.display = "none";
}

showAnswer.addEventListener("click", function () {
    answer.textContent = flashcards[currentIndex].answer;
    answer.style.display = "block";
});

next.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % flashcards.length;
    displayCard();
});

previous.addEventListener("click", function () {
    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
    displayCard();
});

addCard.addEventListener("click", function () {
    let q = newQuestion.value.trim();
    let a = newAnswer.value.trim();

    if (q === "" || a === "") {
        alert("Please enter both question and answer!");
        return;
    }

    flashcards.push({
        question: q,
        answer: a
    });

    currentIndex = flashcards.length - 1;

    newQuestion.value = "";
    newAnswer.value = "";

    displayCard();
    alert("Flashcard added successfully!");
});

editCard.addEventListener("click", function () {
    let q = newQuestion.value.trim();
    let a = newAnswer.value.trim();

    if (q === "" || a === "") {
        alert("Enter new question and answer!");
        return;
    }

    flashcards[currentIndex] = {
        question: q,
        answer: a
    };

    newQuestion.value = "";
    newAnswer.value = "";

    displayCard();
    alert("Flashcard updated successfully!");
});

deleteCard.addEventListener("click", function () {
    if (flashcards.length === 1) {
        alert("At least one flashcard is required!");
        return;
    }

    flashcards.splice(currentIndex, 1);
    currentIndex = 0;

    displayCard();
    alert("Flashcard deleted successfully!");
});

displayCard();