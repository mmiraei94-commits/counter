const resultElement = document.getElementById("result");
// console.log(resultElement);
const btnDecreaseElement = document.getElementById("btnDecrease");
const btnResetElement = document.getElementById("btnReset");
const btnIncreaseElement = document.getElementById("btnIncrease");
let count = 0;

btnDecreaseElement.addEventListener("click", function () {
  count--;
  resultElement.textContent = count;
  if (count < 0) resultElement.style.color = "red";
  if (count == 0) resultElement.style.color = "black";
});
btnResetElement.addEventListener("click", function () {
  count = 0;
  resultElement.textContent = count;
  resultElement.style.color = "black";
});
btnIncreaseElement.addEventListener("click", function () {
  count++;
  resultElement.textContent = count;
  if (count > 0) resultElement.style.color = "green";
  if (count == 0) resultElement.style.color = "black";
});
