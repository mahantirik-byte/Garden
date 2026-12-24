
const home = document.getElementById("home");
const night = document.getElementById("night");

const openTulip = document.getElementById("openTulip");
const openHeart = document.getElementById("openHeart");
const backButton = document.getElementById("backButton");

const starsContainer = document.getElementById("stars");
const shootingContainer = document.getElementById("shooting-stars");
const sparklesContainer = document.getElementById("sparkles");
const flowerScene = document.getElementById("flower-scene");

// Create stars
for (let i = 0; i < 110; i++) {
  const star = document.createElement("div");

  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 5 + "s";
  star.style.animationDuration = 2 + Math.random() * 4 + "s";

  starsContainer.appendChild(star);
}

// Create golden sparkles
for (let i = 0; i < 28; i++) {
  const sparkle = document.createElement("div");

  sparkle.className = "sparkle";
  sparkle.style.left = Math.random() * 100 + "%";
  sparkle.style.top = 35 + Math.random() * 60 + "%";
  sparkle.style.animationDelay = Math.random() * 5 + "s";

  sparklesContainer.appendChild(sparkle);
}

// Create a tulip
function createTulip(color, height, delay) {
  const plant = document.createElement("div");

  plant.className = `plant ${color} bloom`;
  plant.style.setProperty("--stem-height", height + "px");

  plant.innerHTML = `
    <div class="stem"></div>

    <div class="leaf leaf-left"></div>
    <div class="leaf leaf-right"></div>

    <div class="flower-head">
      <div class="petal petal-left"></div>
      <div class="petal petal-center"></div>
      <div class="petal petal-right"></div>
    </div>
  `;

  plant.querySelector(".stem").style.animationDelay = delay + "s";

  plant.querySelector(".leaf-left").style.animationDelay =
    (delay + 2.2) + "s";

  plant.querySelector(".leaf-right").style.animationDelay =
    (delay + 2.8) + "s";

  plant.querySelector(".flower-head").style.animationDelay =
    (delay + 3.8) + "s";

  plant.querySelectorAll(".petal").forEach(petal => {
    petal.style.animationDelay = (delay + 5.3) + "s";
  });

  return plant;
}

// Grow all three flowers
function growGarden() {
  flowerScene.innerHTML = "";

  flowerScene.appendChild(createTulip("pink", 185, 0));
  flowerScene.appendChild(createTulip("white", 235, 0.8));
  flowerScene.appendChild(createTulip("purple", 195, 1.5));
}

// Open night garden
function openSurprise() {
  home.classList.add("hidden");
  night.classList.remove("hidden");

  growGarden();
}

// Both icons open the garden
openTulip.addEventListener("click", openSurprise);
openHeart.addEventListener("click", openSurprise);

// Back button
backButton.addEventListener("click", () => {
  night.classList.add("hidden");
  home.classList.remove("hidden");
});

// Shooting star effect
function createShootingStar() {
  if (night.classList.contains("hidden")) return;

  const star = document.createElement("div");

  star.className = "shooting-star";
  star.style.left = (20 + Math.random() * 75) + "%";
  star.style.top = (5 + Math.random() * 40) + "%";

  shootingContainer.appendChild(star);

  setTimeout(() => star.remove(), 1400);
}

// Random shooting stars
function scheduleShootingStar() {
  const delay = 4000 + Math.random() * 5000;

  setTimeout(() => {
    if (!night.classList.contains("hidden")) {
      createShootingStar();

      if (Math.random() > 0.5) {
        setTimeout(createShootingStar, 800);
      }
    }

    scheduleShootingStar();
  }, delay);
}

scheduleShootingStar();
