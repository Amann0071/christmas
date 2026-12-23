const reel = document.querySelector("#reel-video");
const soundButton = document.querySelector("#sound-button");
const scene = document.querySelector("#scene");
const videoFrame = document.querySelector(".video-frame");
const depthElements = document.querySelectorAll("[data-depth]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function resetScene() {
  scene.style.transform = "";
  videoFrame.style.transform = "";
  depthElements.forEach((element) => {
    element.style.setProperty("--depth", "0px");
  });
}

function moveScene(event) {
  if (reduceMotion.matches) return;

  const bounds = scene.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;

  scene.style.transform = `rotateX(${y * -7}deg) rotateY(${x * 9}deg)`;
  videoFrame.style.transform = `translateZ(34px) rotateX(${y * -8}deg) rotateY(${x * 11}deg)`;
  depthElements.forEach((element) => {
    element.style.setProperty("--depth", `${element.dataset.depth}px`);
  });
}

scene.addEventListener("pointermove", moveScene);
scene.addEventListener("pointerleave", resetScene);

async function playWithMusic() {
  reel.muted = false;
  reel.volume = 1;

  try {
    await reel.play();
    soundButton.classList.add("is-hidden");
  } catch {
    soundButton.querySelector("span:last-child").textContent = "Tap to enable sound";
  }
}

soundButton.addEventListener("click", playWithMusic);
reel.addEventListener("click", playWithMusic);
