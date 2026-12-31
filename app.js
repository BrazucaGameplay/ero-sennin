const loadingScreen = document.querySelector("#loading-screen");
const galleryScreen = document.querySelector("#gallery-screen");
const tabs = [...document.querySelectorAll(".filter-tab")];
const card = document.querySelector(".image-card");
const emptyState = document.querySelector("#empty-state");

window.setTimeout(() => {
  loadingScreen.classList.add("is-hidden");
  galleryScreen.classList.remove("is-hidden");
}, 1450);

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
    const filter = tab.dataset.filter;
    // O estado real será recebido do jogo principal; por enquanto a imagem aguarda esse vínculo.
    const matches = filter === "all";
    card.classList.toggle("is-hidden", !matches);
    emptyState.classList.toggle("is-hidden", matches);
  });
});
