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
window.quizLabelsReady = fetch('../../data/utils/quiz_labels.json')
    .then(response => response.json())
    .then(data => {
        window.quizLabels = data;
    });

// Simple input quiz
window.renderInputQuiz = function(containerId, quizData, currentLang) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    const inputElements = [];

    quizData.forEach((question, index) => {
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

        const feedbackButtonWrapper = document.createElement('div');
        feedbackButtonWrapper.classList.add('feedback-button-wrapper');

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

                const nextInput = inputElements[index + 1];
                if (nextInput && !nextInput.disabled) {
                    nextInput.focus();
                }
            } else {
                feedback.textContent = window.quizLabels?.[currentLang]?.wrong || 'Try again!';
                feedback.classList.add('incorrect');
                input.classList.add('incorrect');
            }
        });

        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                checkButton.click();
            }
        });

        feedbackButtonWrapper.append(checkButton, feedback)
        div.append(input, feedbackButtonWrapper);
        container.appendChild(div);

        inputElements.push(input);
    });
};

// Conversation quiz
window.renderConversationQuiz = function (containerId, quizData, currentLang) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    let step = 0;
    let previousAnswerIndex = null;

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
            let promptToShow = '';

            if (typeof item.prompt === 'string') {
                promptToShow = item.prompt;
            } else if (Array.isArray(item.prompt)) {
                for (const option of item.prompt) {
                    if (option.indices.includes(previousAnswerIndex)) {
                        promptToShow = option.text;
                        break;
                    }
                }
                // Fallback if nothing is matched
                if (!promptToShow && item.prompt[0]) {
                    promptToShow = item.prompt[0].text;
                }
            }

            const promptText = document.createElement('p');
            promptText.textContent = promptToShow;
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

        if (item.answers && item.answers.length > 0) {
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

                const matchedIndex = correctAnswers.findIndex(ans => ans === userInput);

                if (matchedIndex !== -1) {
                    previousAnswerIndex = matchedIndex;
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

            input.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    checkButton.click();
                }
            });

            inputRow.append(input, checkButton);
            container.append(inputRow, feedback);

            if (step > 0) input.focus();
        } else {
            setTimeout(() => {
                step++;
                showStep();
            }, 1000);
        }
    }

    showStep();
};

window.renderFillQuiz = function(containerId, quizData, currentLang) {
    const container = document.getElementById(containerId);
    if(!container) return;
    container.innerHTML = '';

    const wrapper = document.createElement('div');
    wrapper.classList.add('fill-quiz-wrapper');

    const inputs = [];

    quizData.forEach((part) => {
        if (part.text) {
            const span = document.createElement('span');
            span.textContent = part.text;
            wrapper.appendChild(span);
        }

        if (part.answers) {
            const input = document.createElement('input');
            input.type = 'text';
            input.dataset.answers = JSON.stringify(part.answers);
            inputs.push(input);

            input.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') {
                    checkButton.click();
                } else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                    const nextInput = inputs[inputs.indexOf(input) + 1];
                    if (nextInput) nextInput.focus();
                }
            });

            wrapper.appendChild(input);
        }
    });

    const checkButton = document.createElement('button');
    checkButton.textContent = window.quizLabels?.[currentLang]?.check || 'Check';
    checkButton.classList.add('fill-quiz-button');

    const feedback = document.createElement('p');
    feedback.classList.add('quiz-feedback');

    checkButton.addEventListener('click', () => {
        let allCorrect = true;

        inputs.forEach((input) => {
            const userAnswer = normaliseAnswer(input.value);
            const correctAnswers = JSON.parse(input.dataset.answers).map(normaliseAnswer);

            if (correctAnswers.includes(userAnswer)) {
                input.classList.remove('incorrect');
                input.classList.add('correct');
                input.disabled = true;
            } else {
                input.classList.add('incorrect');
                allCorrect = false;
            }
        });

        if (allCorrect) {
            checkButton.disabled = true;
            checkButton.style.opacity = 0.7;
            feedback.textContent = window.quizLabels?.[currentLang]?.correct || 'Correct!';
        } else {
            feedback.textContent = window.quizLabels?.[currentLang]?.wrong || 'Try again!';
        }

        feedback.classList.toggle('correct', allCorrect);
        feedback.classList.toggle('incorrect', !allCorrect);
    });

    const checkRow = document.createElement('div');
    checkRow.classList.add('fill-quiz-check');
    checkRow.append(feedback, checkButton);

    wrapper.appendChild(checkRow);
    container.appendChild(wrapper);
};