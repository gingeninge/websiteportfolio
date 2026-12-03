//JS (Rain effect Dev) 1 june 2024 https://dev.to/j471n/colorful-rain-with-js-514j

const rainContainer = document.querySelector(".rain-container");

// background Colors for the raindrop
const background = [
  "linear-gradient(transparent, #d8f3d7)",
];

const amount = 100; // amount of raindops
let i = 0;

// Looping and creating the raindrop then adding to the rainContainer
while (i < amount) {
  //  Creating and Element
  const drop = document.createElement("i");

  //   CSS Properties for raindrop
  const raindropProperties = {
    width: Math.random() * 5 + "px",
    positionX: Math.floor(Math.random() * window.innerWidth) + "px",
    delay: Math.random() * -20 + "s",
    duration: Math.random() * 20 + "s",
    bg: background[Math.floor(Math.random() * background.length)],
    opacity: Math.random() + 0.2
  };

  //   Setting Styles for raindrop
  drop.style.width = raindropProperties.width;
  drop.style.left = raindropProperties.positionX;
  drop.style.animationDelay = raindropProperties.delay;
  drop.style.animationDuration = raindropProperties.duration;
  drop.style.background = raindropProperties.bg;
  drop.style.opacity = raindropProperties.opacity;

  //   Appending the raindrop in the raindrop container
  rainContainer.appendChild(drop);
  i++;
}
(function () {
  const AMOUNT = 100;
  const rain = document.createElement("div");
  rain.className = "rain";
  rain.setAttribute("aria-hidden", "true");

  for (let i = 0; i < AMOUNT; i++) {
    const drop = document.createElement("i");
    drop.style.width = Math.random() * 5 + "px";
    drop.style.left = Math.floor(Math.random() * window.innerWidth) + "px";
    drop.style.animationDelay = Math.random() * -20 + "s";
    drop.style.animationDuration = 5 + Math.random() * 15 + "s";
    drop.style.background = "linear-gradient(transparent, #d8f3d7)";
    drop.style.opacity = Math.random() + 0.2;
    rain.appendChild(drop);
  }

  document.body.prepend(rain);
})();
