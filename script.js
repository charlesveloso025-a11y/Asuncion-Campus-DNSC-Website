// Pictures carousel: builds one dot per slide, click to jump, auto-advances.
const slides = document.querySelectorAll(".carousel .slide");
const dotsBox = document.querySelector(".carousel .dots");
const SECONDS_PER_SLIDE = 5;   // change this to speed up or slow down
let current = 0;
let timer;

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "dot" + (i === 0 ? " active" : "");
  dot.setAttribute("aria-label", "Show picture " + (i + 1));
  dot.addEventListener("click", () => { show(i); restart(); });
  dotsBox.appendChild(dot);
});

const dots = dotsBox.querySelectorAll(".dot");

function show(i) {
  slides[current].classList.remove("active");
  dots[current].classList.remove("active");
  current = (i + slides.length) % slides.length;
  slides[current].classList.add("active");
  dots[current].classList.add("active");
}

function restart() {
  clearInterval(timer);
  timer = setInterval(() => show(current + 1), SECONDS_PER_SLIDE * 1000);
}

restart();