// Quiz Application JavaScript
class QuizApp {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.timeLeft = 30;
        this.timer = null;
        this.startTime = null;
        this.totalTime = 0;
        
        this.initializeQuiz();
        this.bindEvents();
    }

    // Sample quiz questions
    initializeQuiz() {
        this.questions = [
            {
                question: "What is the capital of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correct: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1
            },
            {
                question: "What is the largest mammal in the world?",
                options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                correct: 1
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: 2
            },
            {
                question: "What is the chemical symbol for gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correct: 2
            },
            {
                question: "Which ocean is the largest?",
                options: ["Atlantic", "Indian", "Pacific", "Arctic"],
                correct: 2
            },
            {
                question: "What is the smallest country in the world?",
                options: ["Monaco", "Vatican City", "Liechtenstein", "San Marino"],
                correct: 1
            },
            {
                question: "Which programming language is known as the 'mother of all languages'?",
                options: ["C", "Java", "Python", "Assembly"],
                correct: 0
            },
            {
                question: "What is the fastest land animal?",
                options: ["Lion", "Cheetah", "Leopard", "Tiger"],
                correct: 1
            },
            {
                question: "Which year did World War II end?",
                options: ["1944", "1945", "1946", "1947"],
                correct: 1
            }
        ];
    }

    bindEvents() {
        // Welcome screen events
        document.getElementById('start-quiz').addEventListener('click', () => {
            this.startQuiz();
        });

        // Quiz screen events
        document.getElementById('next-question').addEventListener('click', () => {
            this.nextQuestion();
        });

        // Results screen events
        document.getElementById('restart-quiz').addEventListener('click', () => {
            this.restartQuiz();
        });

        document.getElementById('review-answers').addEventListener('click', () => {
            this.showReview();
        });

        // Review screen events
        document.getElementById('back-to-results').addEventListener('click', () => {
            this.showResults();
        });

        document.getElementById('new-quiz').addEventListener('click', () => {
            this.restartQuiz();
        });
    }

    startQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.startTime = Date.now();
        
        this.showScreen('quiz-screen');
        this.displayQuestion();
        this.startTimer();
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        
        // Update question counter and progress
        document.getElementById('question-counter').textContent = 
            `Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`;
        
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
        
        // Display question
        document.getElementById('question-text').textContent = question.question;
        
        // Create options
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.addEventListener('click', () => {
                this.selectOption(index);
            });
            optionsContainer.appendChild(optionElement);
        });
        
        // Reset next button
        document.getElementById('next-question').disabled = true;
    }

    selectOption(optionIndex) {
        // Disable all options
        const options = document.querySelectorAll('.option');
        options.forEach(option => {
            option.classList.add('disabled');
            option.style.pointerEvents = 'none';
        });
        
        // Mark selected option
        options[optionIndex].classList.add('selected');
        
        // Store user answer
        this.userAnswers[this.currentQuestionIndex] = optionIndex;
        
        // Check if correct
        const question = this.questions[this.currentQuestionIndex];
        if (optionIndex === question.correct) {
            this.score++;
            options[optionIndex].classList.add('correct');
        } else {
            options[optionIndex].classList.add('incorrect');
            options[question.correct].classList.add('correct');
        }
        
        // Enable next button
        document.getElementById('next-question').disabled = false;
        
        // Stop timer
        this.stopTimer();
    }

    startTimer() {
        this.timeLeft = 30;
        this.updateTimerDisplay();
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();
            
            if (this.timeLeft <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    updateTimerDisplay() {
        const timerElement = document.getElementById('timer');
        timerElement.textContent = this.timeLeft;
        
        // Add warning class when time is running low
        if (this.timeLeft <= 10) {
            timerElement.classList.add('warning');
        } else {
            timerElement.classList.remove('warning');
        }
    }

    timeUp() {
        this.stopTimer();
        
        // Auto-select no answer (index -1 for no selection)
        this.userAnswers[this.currentQuestionIndex] = -1;
        
        // Disable all options
        const options = document.querySelectorAll('.option');
        options.forEach(option => {
            option.classList.add('disabled');
            option.style.pointerEvents = 'none';
        });
        
        // Show correct answer
        const question = this.questions[this.currentQuestionIndex];
        options[question.correct].classList.add('correct');
        
        // Enable next button
        document.getElementById('next-question').disabled = false;
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex < this.questions.length) {
            this.displayQuestion();
            this.startTimer();
        } else {
            this.finishQuiz();
        }
    }

    finishQuiz() {
        this.stopTimer();
        this.totalTime = Math.floor((Date.now() - this.startTime) / 1000);
        
        this.showResults();
    }

    showResults() {
        this.showScreen('results-screen');
        
        // Update score display
        document.getElementById('final-score').textContent = this.score;
        document.getElementById('score-percentage').textContent = 
            `${Math.round((this.score / this.questions.length) * 100)}%`;
        
        // Update performance message
        const percentage = (this.score / this.questions.length) * 100;
        const performanceTitle = document.getElementById('performance-title');
        const performanceDescription = document.getElementById('performance-description');
        
        if (percentage >= 90) {
            performanceTitle.textContent = "Outstanding! 🌟";
            performanceDescription.textContent = "You have excellent knowledge!";
        } else if (percentage >= 70) {
            performanceTitle.textContent = "Great job! 👏";
            performanceDescription.textContent = "You did very well on this quiz!";
        } else if (percentage >= 50) {
            performanceTitle.textContent = "Good effort! 👍";
            performanceDescription.textContent = "You have a solid understanding!";
        } else {
            performanceTitle.textContent = "Keep learning! 📚";
            performanceDescription.textContent = "Practice makes perfect!";
        }
        
        // Update summary
        document.getElementById('correct-count').textContent = this.score;
        document.getElementById('incorrect-count').textContent = 
            this.questions.length - this.score;
        
        const minutes = Math.floor(this.totalTime / 60);
        const seconds = this.totalTime % 60;
        document.getElementById('time-taken').textContent = 
            `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    showReview() {
        this.showScreen('review-screen');
        
        const reviewContainer = document.getElementById('review-questions');
        reviewContainer.innerHTML = '';
        
        this.questions.forEach((question, index) => {
            const reviewItem = document.createElement('div');
            reviewItem.className = 'review-item';
            
            const userAnswer = this.userAnswers[index];
            const isCorrect = userAnswer === question.correct;
            
            reviewItem.innerHTML = `
                <div class="review-question">
                    ${index + 1}. ${question.question}
                </div>
                <div class="review-options">
                    ${question.options.map((option, optionIndex) => {
                        let className = 'review-option';
                        if (optionIndex === question.correct) {
                            className += ' correct-answer';
                        } else if (optionIndex === userAnswer) {
                            className += userAnswer === question.correct ? ' correct-answer' : ' incorrect-answer';
                        }
                        
                        return `<div class="${className}">${option}</div>`;
                    }).join('')}
                </div>
            `;
            
            reviewContainer.appendChild(reviewItem);
        });
    }

    restartQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.timeLeft = 30;
        this.startTime = null;
        this.totalTime = 0;
        
        this.showScreen('welcome-screen');
    }

    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        document.getElementById(screenId).classList.add('active');
    }
}

// Initialize the quiz application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});
