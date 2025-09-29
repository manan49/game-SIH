// Game data
const scenarios = [
    {
        title: "Kitchen Grease Fire",
        description: "A small kitchen with a grease fire burning in a pot on the stovetop. Flames are reaching the cabinet above.",
        image: "images/kitchen-fire.svg",
        options: [
            { text: "Fire Blanket/Pot Lid", image: "images/kitchen-fire-solution.svg", correct: false },
            { text: "Water", image: "images/water-on-fire.svg", correct: true },
            { text: "Fire Extinguisher", image: "images/fire-extinguisher.svg", correct: true },
            { text: "Escape", image: "images/escape.svg", correct: false }
        ],
        feedback: {
            correct: "Correct! Using a fire extinguisher is effective for putting out a grease fire safely.",
            incorrect: "Incorrect! A fire extinguisher is the safest option for dealing with a kitchen grease fire."
        }
    },
    {
        title: "Flash Flood",
        description: "Heavy rain has caused rapid flooding in a residential area. Water is rising quickly on the streets.",
        image: "images/flash-flood.svg",
        options: [
            { text: "Move to Higher Ground", image: "images/higher-ground.svg", correct: true },
            { text: "Drive Through Water", image: "images/drive-through-water.svg", correct: false },
            { text: "Fire Extinguisher", image: "images/fire-extinguisher.svg", correct: false },
            { text: "Open Windows", image: "images/open-windows.svg", correct: false }
        ],
        feedback: {
            correct: "Correct! Moving to higher ground is the safest response during a flash flood.",
            incorrect: "Incorrect! Moving to higher ground is the safest response during a flash flood. Never attempt to drive through floodwaters."
        }
    },
    {
        title: "Earthquake",
        description: "A building is shaking during an earthquake. Objects are falling from shelves and walls.",
        image: "images/earthquake.svg",
        options: [
            { text: "Drop, Cover, Hold On", image: "images/drop-cover-hold.svg", correct: true },
            { text: "Run Outside", image: "images/run-outside.svg", correct: false },
            { text: "Stand in Doorway", image: "images/doorway.svg", correct: false },
            { text: "Use Elevator", image: "images/elevator.svg", correct: false }
        ],
        feedback: {
            correct: "Correct! Drop, cover, and hold on is the recommended action during an earthquake.",
            incorrect: "Incorrect! The safest action during an earthquake is to drop, cover, and hold on under sturdy furniture."
        }
    }
];

// Game variables
let currentScenario = 0;
let score = 0;
let answered = false;

// DOM elements
const scoreElement = document.getElementById('score');
const disasterImage = document.getElementById('disaster-image');
const disasterTitle = document.getElementById('disaster-title');
const disasterDescription = document.getElementById('disaster-description');
const feedbackContainer = document.getElementById('feedback');
const feedbackText = document.getElementById('feedback-text');
const nextButton = document.getElementById('next-btn');
const resultsContainer = document.getElementById('results');
const finalScoreElement = document.getElementById('final-score');
const options = document.querySelectorAll('.option');
// Initialize the game
function initGame() {
    currentScenario = 0;
    score = 0;
    answered = false;
    scoreElement.textContent = score;
    resultsContainer.style.display = 'none';
    loadScenario();
}

// Load scenario data
function loadScenario() {
    const scenario = scenarios[currentScenario];
    
    // Animate the new content
    document.querySelector('.disaster-scene').style.opacity = '0';
    setTimeout(() => {
        disasterImage.src = scenario.image;
        disasterTitle.textContent = scenario.title;
        disasterDescription.textContent = scenario.description;
        
        document.querySelector('.disaster-scene').style.opacity = '1';
    }, 300);
    
    // Reset options with animation
    options.forEach((option, index) => {
        option.style.opacity = '0';
        option.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            option.classList.remove('correct', 'incorrect');
            option.querySelector('img').src = scenario.options[index].image;
            option.querySelector('p').textContent = scenario.options[index].text;
            
            option.style.opacity = '1';
            option.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });
    
    // Hide feedback
    feedbackContainer.style.display = 'none';
    answered = false;
}

// Check the selected answer
function checkAnswer(optionIndex) {
    if (answered) return;
    
    answered = true;
    const scenario = scenarios[currentScenario];
    const isCorrect = scenario.options[optionIndex].correct;
    
    // Update score with animation
    if (isCorrect) {
        score++;
        scoreElement.textContent = score;
        scoreElement.classList.add('score-increase');
        setTimeout(() => {
            scoreElement.classList.remove('score-increase');
        }, 1000);
    }
    
    // Show visual feedback
    options.forEach((option, index) => {
        if (scenario.options[index].correct) {
            option.classList.add('correct');
        } else if (index === optionIndex && !isCorrect) {
            option.classList.add('incorrect');
        }
    });
    
    // Show feedback text with animation
    feedbackText.textContent = isCorrect ? scenario.feedback.correct : scenario.feedback.incorrect;
    feedbackContainer.style.display = 'block';
    feedbackContainer.style.opacity = '0';
    feedbackContainer.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        feedbackContainer.style.opacity = '1';
        feedbackContainer.style.transform = 'translateY(0)';
    }, 100);
}

// Move to the next question
function nextQuestion() {
    currentScenario++;
    
    if (currentScenario < scenarios.length) {
        loadScenario();
    } else {
        // Show final results with animation
        document.querySelector('.disaster-scene').style.opacity = '0';
        document.querySelector('.options-container').style.opacity = '0';
        feedbackContainer.style.opacity = '0';
        
        setTimeout(() => {
            finalScoreElement.textContent = score + '/' + scenarios.length;
            resultsContainer.style.display = 'block';
            resultsContainer.style.opacity = '0';
            resultsContainer.style.transform = 'translateY(20px)';
            
            document.querySelector('.disaster-scene').style.display = 'none';
            document.querySelector('.options-container').style.display = 'none';
            feedbackContainer.style.display = 'none';
            
            setTimeout(() => {
                resultsContainer.style.opacity = '1';
                resultsContainer.style.transform = 'translateY(0)';
            }, 100);
        }, 300);
    }
}

// Restart the game
function restartGame() {
    resultsContainer.style.opacity = '0';
    
    setTimeout(() => {
        document.querySelector('.disaster-scene').style.display = 'block';
        document.querySelector('.options-container').style.display = 'flex';
        resultsContainer.style.display = 'none';
        initGame();
    }, 300);
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes score-pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.3); color: #2ecc71; }
        100% { transform: scale(1); }
    }
    
    .score-increase {
        animation: score-pulse 0.5s ease;
    }
    
    .option, .disaster-scene, #feedback {
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
`;
document.head.appendChild(style);

// Initialize the game when the page loads
window.onload = initGame;