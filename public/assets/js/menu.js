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

function matchesSearch(text, terms) {
  return terms.every(term => text.includes(term));
}

function filterMenu(query) {
  const terms = searchText(query).split(" ").filter(Boolean);
  const sections = document.getElementById("menu-sections");
  const links = document.getElementById("section-links");
  let hasResults = false;

  for (const [index, section] of Array.from(sections.children).entries()) {
    for (const dish of section.querySelectorAll(".dish")) {
      const variants = dish.querySelectorAll(".variant-row");
      for (const variant of variants) {
        variant.hidden = !matchesSearch(variant.dataset.searchText, terms);
      }
      dish.hidden = variants.length
        ? !dish.querySelector(".variant-row:not([hidden])")
        : !matchesSearch(dish.dataset.searchText, terms);
    }

    for (const collection of section.querySelectorAll(".menu-collection")) {
      collection.hidden = !collection.querySelector(".dish:not([hidden])");
    }
    section.hidden = !section.querySelector(".dish:not([hidden])");
    links.children[index].hidden = section.hidden;
    hasResults ||= !section.hidden;
  }

  links.hidden = !hasResults;
  document.getElementById("search-empty").hidden = hasResults;
}

function renderDishPhoto(dish, item) {
  const button = element("button", "dish-photo");
  button.type = "button";
  button.setAttribute("aria-label", "Увеличить фото «" + dish.name + "»");
  button.setAttribute("aria-haspopup", "dialog");

  const thumbnail = element("img");
  thumbnail.classList.toggle("dish-photo-mirrored", Boolean(dish.mirrorPhoto));
  thumbnail.alt = "";
  thumbnail.width = 320;
  thumbnail.height = 320;
  thumbnail.setAttribute("loading", "lazy");
  thumbnail.setAttribute("decoding", "async");
  thumbnail.addEventListener("error", () => {
    item.classList.remove("dish-with-photo");
    button.remove();
  }, { once: true });
  thumbnail.sizes = "(max-width: 25.9rem) 27vw, 7rem";
  thumbnail.srcset = dish.photo + "-320.webp 320w, " + dish.photo + "-640.webp 640w";
  thumbnail.src = dish.photo + "-320.webp";
  button.append(thumbnail);

  button.addEventListener("click", () => {
    const dialog = document.getElementById("dish-photo-dialog");
    const photo = element("img", "dish-photo-large");
    photo.classList.toggle("dish-photo-mirrored", Boolean(dish.mirrorPhoto));
    photo.alt = dish.name;
    photo.width = 960;
    photo.height = 960;
    photo.addEventListener("error", () => {
      photo.replaceWith(element("p", null, "Не удалось загрузить фото."));
    }, { once: true });
    document.getElementById("dish-photo-title").textContent = dish.name;
    document.getElementById("dish-photo-content").replaceChildren(photo);
    photo.src = dish.photo + "-960.webp";
    dialog.showModal();
  });

  return button;
}

function renderDishes(dishes, searchScope, { headingTag = "h3", compact = false } = {}) {
  const list = element("div", compact ? "collection-dishes" : "dishes");
  for (const dish of dishes) {
    const item = element("article", "dish");
    const searchLabel = searchScope + " " + dish.name;
    item.dataset.searchText = searchText(searchLabel);
    const content = dish.photo ? element("div", "dish-content") : item;
    if (dish.photo) {
      item.classList.add("dish-with-photo");
      item.append(renderDishPhoto(dish, item), content);
    }

    content.append(element(headingTag, null, dish.name));
    if (dish.description) content.append(element("p", "dish-description", dish.description));

    if (dish.variants.length) {
      const variants = element("div", "variants");
      for (const variant of dish.variants) {
        const row = element("div", "variant-row");
        row.dataset.searchText = searchText([
          searchLabel, variant.label, variant.portion
        ].filter(Boolean).join(" "));
        const meta = element("div", "variant-meta");
        meta.append(
          element("span", "variant-label", variantDetails(variant)),
          element("strong", "variant-price", priceText(variant.price, variant.minimum))
        );
        row.append(meta);
        variants.append(row);
      }
      content.append(variants);
    } else {
      content.append(element("p", "dish-price-note", "Объём и цену уточняйте у администратора."));
    }
    list.append(item);
  }
  return list;
}

function renderMenu(menu) {
  document.documentElement.dataset.menu = menu.id;
  document.title = menu.title + " — Прованс";
  document.getElementById("menu-title").textContent = menu.title;
  document.getElementById("menu-pdf").href = menu.pdf;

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
    sectionNode.append(heading);

    for (const collection of section.collections ?? []) {
      const block = element("section", "menu-collection");
      block.id = collection.id;
      const title = element("h3", "collection-title", collection.title);
      title.id = collection.id + "-title";
      block.setAttribute("aria-labelledby", title.id);
      const dishes = renderDishes(collection.dishes, section.title + " " + collection.title, {
        headingTag: "h4",
        compact: collection.compact
      });
      block.append(title, dishes);
      sectionNode.append(block);
    }
    if (section.dishes) sectionNode.append(renderDishes(section.dishes, section.title));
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
