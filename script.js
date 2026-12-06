const container = document.querySelector("#container");
const gridBtn = document.querySelector("#grid-btn");

const randomChannel = function (max) {
  return Math.floor(Math.random() * (max + 1));
};

function createGrid(size) {
  container.replaceChildren();
  container.style.setProperty("--grid-size", size);

  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      const cell = document.createElement("div");
      const channels = [randomChannel(255), randomChannel(255), randomChannel(255)];

      cell.dataset.color = channels.join(",");
      cell.style.backgroundColor = `rgb(${channels.join(", ")})`;
      container.appendChild(cell);
    }
  }
}

container.addEventListener("pointerover", function (event) {
  const cell = event.target;

  if (!(cell instanceof HTMLElement) || cell.parentElement !== container) {
    return;
  }

  const channels = cell.dataset.color.split(",").map(Number);
  const darkerChannels = channels.map((channel) => Math.floor(channel * 0.9));

  cell.dataset.color = darkerChannels.join(",");
  cell.style.backgroundColor = `rgb(${darkerChannels.join(", ")})`;
});

gridBtn.addEventListener("click", function () {
  const answer = prompt("Select the number of squares per side (1–100):");
  if (answer === null) {
    return;
  }

  const input = Number(answer);

  if (!Number.isInteger(input) || input < 1 || input > 100) {
    alert("Enter a whole number between 1 and 100.");
    return;
  }

  createGrid(input);
});
createGrid(16);
