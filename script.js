const button = document.getElementById("openBtn");
const content = document.getElementById("valentineContent");

button.addEventListener("click", function() {
  button.style.display = "none";
  content.classList.add("show");
  
  for (let i = 0; i < 25; i++) {
  const burst = document.createElement("div");
  burst.innerHTML = "💖";
  burst.classList.add("burst");
  document.body.appendChild(burst);

  burst.style.left = Math.random() * window.innerWidth + "px";
  burst.style.top = Math.random() * window.innerHeight + "px";

  setTimeout(() => burst.remove(), 2000);
}
});

