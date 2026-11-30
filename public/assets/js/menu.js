"use strict";

const rubles = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0
});

function element(tagName, className, text) {
  const node = document.createElement(tagName);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function priceText(price, minimum) {
  return (minimum ? "минимум " : "") + rubles.format(price);
}

function variantDetails(variant) {
  return [variant.label, variant.portion].filter(Boolean).join(" · ") || "Порция";
}

function searchText(text) {
  return text.normalize("NFC")
    .toLocaleLowerCase("ru-RU")
    .replaceAll("ё", "е")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function filterMenu(query) {
  const terms = searchText(query).split(" ").filter(Boolean);
  const sections = document.getElementById("menu-sections");
  const links = document.getElementById("section-links");
  let hasResults = false;

  for (const [index, section] of Array.from(sections.children).entries()) {
    for (const dish of section.querySelectorAll(".dish")) {
      for (const variant of dish.querySelectorAll(".variant-row")) {
        variant.hidden = !terms.every(term => variant.dataset.searchText.includes(term));
      }
      dish.hidden = !dish.querySelector(".variant-row:not([hidden])");
    }
    section.hidden = !section.querySelector(".dish:not([hidden])");
    links.children[index].hidden = section.hidden;
    hasResults ||= !section.hidden;
  }

  links.hidden = !hasResults;
  document.getElementById("search-empty").hidden = hasResults;
}

function renderMenu(menu) {
  document.documentElement.dataset.menu = menu.id;
  document.title = menu.title + " — Прованс";
  document.getElementById("menu-title").textContent = menu.title;
  document.getElementById("menu-pdf").href = menu.pdf;
  const art = document.getElementById("menu-art");
  art.src = menu.image;
  art.hidden = false;

  document.querySelectorAll("[data-menu-link]").forEach(link => {
    if (link.dataset.menuLink === menu.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  const sectionLinks = document.getElementById("section-links");
  const sections = document.getElementById("menu-sections");
  sectionLinks.replaceChildren();
  sections.replaceChildren();
  for (const section of menu.sections) {
    const link = element("a", null, section.title);
    link.href = "#" + section.id;
    sectionLinks.append(link);

    const sectionNode = element("section", "menu-section");
    sectionNode.id = section.id;
    const heading = element("header", "section-header");
    const backLink = element("a", "back-to-menu", "К началу меню ↑");
    backLink.href = "#menu-start";
    heading.append(element("h2", null, section.title), backLink);
    const dishes = element("div", "dishes");
    sectionNode.append(heading, dishes);

    for (const dish of section.dishes) {
      const item = element("article", "dish");
      item.append(element("h3", null, dish.name));
      if (dish.description) item.append(element("p", "dish-description", dish.description));

      const variants = element("div", "variants");
      for (const variant of dish.variants) {
        const row = element("div", "variant-row");
        row.dataset.searchText = searchText([
          section.title, dish.name, variant.label, variant.portion
        ].filter(Boolean).join(" "));
        const details = variantDetails(variant);
        const meta = element("div", "variant-meta");
        meta.append(
          element("span", "variant-label", details),
          element("strong", "variant-price", priceText(variant.price, variant.minimum))
        );
        row.append(meta);
        variants.append(row);
      }
      item.append(variants);
      dishes.append(item);
    }

    if (section.note) sectionNode.append(element("p", "section-note", "*" + section.note));
    sections.append(sectionNode);
  }

  const sectionId = location.hash.slice(1);
  if (sectionId) document.getElementById(sectionId)?.scrollIntoView();
}

function menuIdForLocation() {
  return new URLSearchParams(location.search).get("menu") === "sushi" ? "sushi" : "main";
}

function start(catalog) {
  const menu = catalog.find(entry => entry.id === menuIdForLocation());
  renderMenu(menu);

  const searchInput = document.getElementById("dish-search");
  searchInput.addEventListener("input", () => filterMenu(searchInput.value));
  filterMenu(searchInput.value);

  document.getElementById("menu-search").hidden = false;
  document.getElementById("menu-status").hidden = true;
}

try {
  start(provenceCatalog);
} catch {
  document.getElementById("menu-pdf").href = "menus/" + menuIdForLocation() + ".pdf";
  document.getElementById("menu-status").textContent = "Не удалось загрузить меню. Обновите страницу или откройте PDF.";
}
