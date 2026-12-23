const reel = document.querySelector("#reel");
const soundButton = document.querySelector("#sound-button");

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
