// quiz.js

// Make case insensitive and ignore punctuation
function normaliseAnswer(str) {
    return str
        .toLowerCase()
        .normalize("NFD") // Decompose accents
        .replace(/[\u0300-\u036f]/g, '') // Remove diacritical marks
        .replace(/[.,!?-]/g, ''). // Remove punctuation and hyphens
        trim();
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

            input.classList.remove('correct', 'incorrect');
            feedback.classList.remove('correct', 'incorrect');

            if (userInput === correctAnswer) {
                feedback.textContent = window.quizLabels?.[currentLang]?.correct || 'Correct!';
                feedback.classList.add('correct');
                input.classList.add('correct');

                input.disabled = true;
                checkButton.disabled = true;
                checkButton.style.opacity = 0.7;
            } else {
                feedback.textContent = window.quizLabels?.[currentLang]?.wrong || 'Try again!';
                feedback.classList.add('incorrect');
                input.classList.add('incorrect');
            }
        });

        div.append(input, checkButton, feedback);
        container.appendChild(div);
    });
};

// Conversation quiz
window.renderConversationQuiz = function (containerId, quizData, currentLang) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    let step = 0;

    function showStep() {

        if (step >= quizData.length) {
            const doneMsg = document.createElement('p');
            doneMsg.textContent = window.quizLabels?.[currentLang]?.done || 'Completed! Well done!';
            doneMsg.classList.add('quiz-done');
            container.appendChild(doneMsg);
            return;
        }

        const item = quizData[step];

        if (item.prompt) {
            const promptText = document.createElement('p');
            promptText.textContent = item.prompt;
            promptText.classList.add('quiz-prompt');
            container.append(promptText);
        }

        if (item.instruction) {
            const langIndex = window.currentLang === 'fr' ? 1 : 0;
            const instruction = document.createElement('p');
            instruction.textContent = item.instruction[langIndex];
            instruction.classList.add('quiz-instruction');
            container.append(instruction);
        }

        const inputRow = document.createElement('div');
        inputRow.classList.add('convo-input-row');

        const input = document.createElement('input');
        input.type = 'text';

        const checkButton = document.createElement('button');
        checkButton.textContent = window.quizLabels?.[currentLang]?.check || 'Check';

        const feedback = document.createElement('span');
        feedback.classList.add('convo-quiz-feedback');

        checkButton.addEventListener('click', () => {
            const userInput = normaliseAnswer(input.value);
            const correctAnswers = item.answers.map(normaliseAnswer);

            input.classList.remove('correct', 'incorrect');
            feedback.classList.remove('correct', 'incorrect');

            if (correctAnswers.includes(userInput)) {
                feedback.textContent = window.quizLabels?.[currentLang]?.correct || 'Correct!';
                feedback.classList.add('correct');
                input.classList.add('correct');
                input.disabled = true;
                checkButton.disabled = true;
                checkButton.style.opacity = 0.7;

                setTimeout(() => {
                    step++;
                    showStep();
                }, 500);
            } else {
                feedback.textContent = window.quizLabels?.[currentLang]?.wrong || 'Try again!';
                feedback.classList.add('incorrect');
                input.classList.add('incorrect');
            }
        });

        inputRow.append(input, checkButton);
        container.append(inputRow, feedback);
    }

    showStep();
};