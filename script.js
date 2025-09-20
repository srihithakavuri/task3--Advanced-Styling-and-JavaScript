// === QUIZ LOGIC ===
const quizData = [
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answer: "CSS"
  },
  {
    question: "Which tag is used to define JavaScript in HTML?",
    options: ["java", "script", "js", "code"],
    answer: "script"
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Microsoft", "Google", "Netscape", "Apple"],
    answer: "Netscape"
  }
];

const quizContainer = document.getElementById("quiz-container");

quizData.forEach((q, i) => {
  const div = document.createElement("div");
  div.classList.add("question-block");
  div.innerHTML = `
    <p>${i+1}. ${q.question}</p>
    ${q.options.map(opt => `
      <label>
        <input type="radio" name="q${i}" value="${opt}"/> ${opt}
      </label>
    `).join("")}
  `;
  quizContainer.appendChild(div);
});

document.getElementById("submit-quiz").addEventListener("click", () => {
  let score = 0;
  quizData.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && selected.value === q.answer) score++;
  });
  document.getElementById("quiz-result").textContent =
    `You scored ${score}/${quizData.length} 🎉`;
});

// === CAROUSEL LOGIC ===
const carouselImages = [
  "https://picsum.photos/500/300?random=1",
  "https://picsum.photos/500/300?random=2",
  "https://picsum.photos/500/300?random=3",
  "https://picsum.photos/500/300?random=4"
];

let currentIndex = 0;
const carouselImage = document.getElementById("carousel-image");

document.querySelector(".prev").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + carouselImages.length) % carouselImages.length;
  carouselImage.src = carouselImages[currentIndex];
});

document.querySelector(".next").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % carouselImages.length;
  carouselImage.src = carouselImages[currentIndex];
});

// === JOKE API FETCH ===
const jokeBtn = document.getElementById("get-joke");
const jokeText = document.getElementById("joke");

jokeBtn.addEventListener("click", async () => {
  const res = await fetch("https://official-joke-api.appspot.com/random_joke");
  const data = await res.json();
  jokeText.textContent = `${data.setup} 😂 ${data.punchline}`;
});
