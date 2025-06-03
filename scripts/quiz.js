// quiz.js

// Make case insensitive and ignore punctuation
function normaliseAnswer(str) {
    return str.toLowerCase().replace(/[.,!?]/g, '').trim();
}

// Get quiz labels
window.quizLabelsReady = fetch('../../data/quiz_labels.json')
    .then(response => response.json())
    .then(data => {
        window.quizLabels = data;
    });

// Simple input quiz
window.renderInputQuiz = function(containerId, quizData, currentLang) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    quizData.forEach((question) => {
        const div = document.createElement('div');
        div.classList.add('quiz-item');

        if (question.image) {
            const img = document.createElement('img');
            img.src = question.image;
            img.alt = question.prompt || 'quiz image';
            img.width = 100;
            div.appendChild(img);
        }

        if (question.prompt) {
            const label = document.createElement('label');
            label.textContent = question.prompt;
            div.appendChild(label);
        }

        const input = document.createElement('input');
        input.type = 'text';
        input.dataset.answer = question.answer;

        const checkButton = document.createElement('button');
        checkButton.textContent = window.quizLabels?.[currentLang]?.check || 'Check';

        const feedback = document.createElement('span');

        checkButton.addEventListener('click', () => {
            const userInput = normaliseAnswer(input.value);
            const correctAnswer = normaliseAnswer(input.dataset.answer);
            feedback.textContent =
                userInput === correctAnswer
                    ? window.quizLabels?.[currentLang]?.correct || 'Correct!'
                    : window.quizLabels?.[currentLang]?.wrong || 'Try again!';
        });

        div.append(input, checkButton, feedback);
        container.appendChild(div);
    });
}