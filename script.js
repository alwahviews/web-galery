const cards = document.querySelectorAll(".card");
const hightLight = document.querySelector(".hightlight");
const cardImg = document.querySelectorAll(".card img");
const hightlightImg = document.querySelector(".hightlight img");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let int = 0;

hightlightImg.src = cardImg[int].src;
prev.style.display = "block";
next.style.display = "block";

next.addEventListener("click", () => {
  int++;
  if (int >= cardImg.length) {
    int = 0;
  }
  hightlightImg.src = cardImg[int].src;
});

prev.addEventListener("click", () => {
  int--;
  if (int < 0) {
    int = cardImg.length - 1;
  }
  hightlightImg.src = cardImg[int].src;
});

cards.forEach((card, index) => {
  card.addEventListener("click", () => {
    console.log(index);
    int = index;
    hightlightImg.src = cardImg[index].src;
  });
});
