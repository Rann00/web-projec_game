const images = [
    { src: 'image/alif.jpg', name: 'alif' },
    { src: 'image/baa.jpg', name: 'ba' },
    { src: 'image/ain.jpg', name: 'ain' },
    { src: 'image/dal.jpg', name: 'dal' },
    { src: 'image/dhadz.jpg', name: 'dhadz' },
    { src: 'image/dho.jpg', name: 'dho' },
    { src: 'image/dza.jpg', name: 'dza' },
    { src: 'image/fa.jpg', name: 'fa' },
    { src: 'image/ghin.jpg', name: 'ghin' },
    { src: 'image/hah.jpg', name: 'hah' },
    { src: 'image/hamzah.jpg', name: 'hamzah' },
    { src: 'image/ja.jpg', name: 'ja' },
    { src: 'image/kha.jpg', name: 'kha' },
    { src: 'image/khaf.jpg', name: 'khaf' },
    { src: 'image/kho.jpg', name: 'kho' },
    { src: 'image/lam.jpg', name: 'lam' },
    { src: 'image/mim.jpg', name: 'mim' },
    { src: 'image/nun.jpg', name: 'nun' },
    { src: 'image/qof.jpg', name: 'qof' },
    { src: 'image/ro.jpg', name: 'ro' },
    { src: 'image/za.jpg', name: 'za' },
    { src: 'image/shod.jpg', name: 'shod' },
    { src: 'image/sin.jpg', name: 'sin' },
    { src: 'image/syin.jpg', name: 'syin' },
    { src: 'image/taa.jpg', name: 'taa' },
    { src: 'image/tho.jpg', name: 'tho' },
    { src: 'image/waw.jpg', name: 'waw' },
    { src: 'image/ya.jpg', name: 'ya' },
    { src: 'image/sa.jpg', name: 'sa' }
];

let currentAudio = null;
let currentColor = 'black';

function showSection(sectionId) {
    document.querySelectorAll('div[id$="-page"]').forEach(div => {
        div.classList.add('hidden');
    });
    document.getElementById(sectionId).classList.remove('hidden');
}

function playSound(audioSrc) {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
    currentAudio = new Audio(audioSrc);
    currentAudio.play();
}

function drawOnImage(imageName) {
    showSection('drawing-page');
    const canvas = document.getElementById('drawing-canvas');
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const img = new Image();
    img.src = `image/${imageName}.jpg`;
    img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    let drawing = false;

    canvas.onmousedown = function () {
        drawing = true;
    };

    canvas.onmouseup = function () {
        drawing = false;
        ctx.beginPath();
    };

    canvas.onmousemove = function (event) {
        if (!drawing) return;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.strokeStyle = currentColor;
        const rect = canvas.getBoundingClientRect();
        ctx.lineTo(event.clientX - rect.left, event.clientY - rect.top);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(event.clientX - rect.left, event.clientY - rect.top);
    };
}

function setColor(color){
    currentColor = color;
}

function checkAnswer(event) {
    event.preventDefault();
    const selectedAnswer = document.querySelector('input[name="quiz-option"]:checked').value;
    const correctAnswer = document.getElementById('quiz-image').dataset.correct;
    const resultDiv = document.getElementById('quiz-result');
    if (selectedAnswer === correctAnswer) {
        resultDiv.textContent = 'Jawaban Benar!';
        resultDiv.style.color = 'green';
    } else {
        resultDiv.textContent = 'Jawaban Salah. Coba Lagi!';
        resultDiv.style.color = 'red';
    }
    document.getElementById('next-question').classList.remove('hidden');
}

function randomizeQuiz() {
    document.getElementById('quiz-result').textContent = '';
    document.getElementById('next-question').classList.add('hidden');

    const randomImage = images[Math.floor(Math.random() * images.length)];
    const quizImage = document.getElementById('quiz-image');
    quizImage.src = randomImage.src;
    quizImage.dataset.correct = randomImage.name;

    const optionsDiv = document.getElementById('quiz-options');
    optionsDiv.innerHTML = '';

    const options = [randomImage];
    while (options.length < 4) {
        const randomOption = images[Math.floor(Math.random() * images.length)];
        if (!options.some(option => option.name === randomOption.name)) {
            options.push(randomOption);
        }
    }

    options.sort(() => Math.random() - 0.5);

    options.forEach(option => {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'quiz-option';
        input.value = option.name;
        label.appendChild(input);
        label.appendChild(document.createTextNode(option.name));
        label.addEventListener('change', checkAnswer);
        optionsDiv.appendChild(label);
        optionsDiv.appendChild(document.createElement('br'));
    });
}

document.addEventListener('DOMContentLoaded', () => {
    randomizeQuiz();
});
