const btnPlus = document.querySelector(".btnPlus");

const number = document.querySelector(".number");
const btnMin = document.querySelector(".btnMin");

const narx = document.querySelector(".narx");

let raqam = 1;

number.textContent = raqam;

btnPlus.addEventListener("click", () => {
  raqam++;
  number.textContent = raqam;
});

btnMin.addEventListener("click", () => {
  {
    if (raqam > 1) raqam--;
    number.textContent = raqam;
  }
});


