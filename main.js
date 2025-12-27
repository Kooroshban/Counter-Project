const canter = document.getElementById("canrter");
const mines = document.getElementById("mines-btn");
const Reset = document.getElementById("Reset-btn");
const plase = document.getElementById("plase-btn");
let cont = 0;
mines.addEventListener("click", () => {
  cont -= 1;
  canter.textContent = cont;
  console.log(canter);
  if (cont < 0) {
    canter.style.color = "red";
  }
});
plase.addEventListener("click", () => {
  cont += 1;
  canter.textContent = cont;
  console.log(canter);
  if (cont > 0) {
    canter.style.color = "green";
  }
});
Reset.addEventListener("click", () => {
  cont = 0;
  canter.textContent = cont;
  console.log(canter);
  if ((cont == 0)) {
    canter.style.color = "#000";
  }
});
