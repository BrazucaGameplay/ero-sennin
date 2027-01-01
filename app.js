const loadingScreen = document.querySelector("#loading-screen");
const galleryScreen = document.querySelector("#gallery-screen");
const categoryTabs = document.querySelector("#category-tabs");
const galleryGrid = document.querySelector("#gallery-grid");
const imageCount = document.querySelector("#image-count");
const emptyState = document.querySelector("#empty-state");

function createTab(label, category, active = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = active ? "filter-tab is-active" : "filter-tab";
  button.dataset.category = category;
  button.textContent = label;
  return button;
}

function renderCards(items) {
  galleryGrid.replaceChildren();

  for (const [index, item] of items.entries()) {
    const article = document.createElement("article");
    article.className = "image-card";

    const link = document.createElement("a");
    link.className = "image-link";
    link.href = item.image;
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", `Abrir imagem de ${item.name}`);

    const imageWrap = document.createElement("div");
    imageWrap.className = "image-wrap";
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = `Arte de ${item.name}`;
    image.loading = "lazy";
    imageWrap.append(image);
    link.append(imageWrap);

    const info = document.createElement("div");
    info.className = "card-info";
    const titleGroup = document.createElement("div");
    const kicker = document.createElement("span");
    kicker.className = "card-kicker";
    kicker.textContent = `WAIFU • ${String(index + 1).padStart(2, "0")}`;
    const title = document.createElement("h2");
    title.textContent = item.name;
    titleGroup.append(kicker, title);

    const decoration = document.createElement("span");
    decoration.className = "card-lock";
    decoration.setAttribute("aria-hidden", "true");
    decoration.textContent = "✧";
    info.append(titleGroup, decoration);
    article.append(link, info);
    galleryGrid.append(article);
  }

  emptyState.classList.toggle("is-hidden", items.length > 0);
  galleryGrid.classList.toggle("is-hidden", items.length === 0);
}

async function initializeGallery() {
  try {
    const response = await fetch("assets/waifus/catalog.json", { cache: "no-cache" });
    if (!response.ok) throw new Error("Catálogo indisponível");

    const catalog = await response.json();
    if (!Array.isArray(catalog.items)) throw new Error("Catálogo inválido");

    const items = catalog.items;
    imageCount.textContent = String(items.length);
    categoryTabs.replaceChildren(createTab("Todas", "all", true));

    for (const item of items) {
      categoryTabs.append(createTab(item.name, item.category));
    }

    renderCards(items);
    categoryTabs.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-category]");
      if (!button) return;

      categoryTabs.querySelectorAll(".filter-tab").forEach((tab) => {
        tab.classList.toggle("is-active", tab === button);
      });

      const category = button.dataset.category;
      renderCards(category === "all" ? items : items.filter((item) => item.category === category));
    });
  } catch (error) {
    galleryGrid.classList.add("is-hidden");
    emptyState.classList.remove("is-hidden");
    emptyState.querySelector("h2").textContent = "Não foi possível carregar a galeria";
    emptyState.querySelector("p").textContent = "Verifique o catálogo de imagens e tente novamente.";
  } finally {
    window.setTimeout(() => {
      loadingScreen.classList.add("is-hidden");
      galleryScreen.classList.remove("is-hidden");
    }, 1450);
  }
}

initializeGallery();
