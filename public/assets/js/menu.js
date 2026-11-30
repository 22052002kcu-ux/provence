"use strict";

const storageKey = "provence-cart-v1";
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

function variantKey(menu, dish, variant) {
  return [menu.id, dish.id, variant.id].join("/");
}

function minutesOfDay(time) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function formatSlot(minuteOfDay) {
  const hour = String(Math.floor(minuteOfDay / 60)).padStart(2, "0");
  const minute = String(minuteOfDay % 60).padStart(2, "0");
  return hour + ":" + minute;
}

function moscowClock(timeZone) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "long",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  });
}

function availableToday(now, settings, clock) {
  const parts = Object.fromEntries(clock.formatToParts(now).map(part => [part.type, part.value]));
  const date = [parts.year, parts.month, parts.day].join("-");
  const hours = settings.openingHours[parts.weekday.toLowerCase()];
  if (!hours) return { date, slots: [], acceptsAsap: false };

  const opens = minutesOfDay(hours.opensAt);
  const closes = minutesOfDay(hours.closesAt);
  const minutes = Number(parts.hour) * 60 + Number(parts.minute)
    + (Number(parts.second) + now.getMilliseconds() / 1000) / 60;
  const interval = settings.slotIntervalMinutes;
  const earliest = Math.max(opens, minutes + settings.minimumLeadTimeMinutes);
  const firstSlot = Math.ceil(earliest / interval) * interval;
  const slots = [];

  for (let minute = firstSlot; minute < closes; minute += interval) {
    const label = formatSlot(minute);
    slots.push({ label, value: date + "T" + label });
  }

  return {
    date,
    slots,
    acceptsAsap: minutes < closes,
    opensLater: minutes < opens ? hours.opensAt : null
  };
}

function normalizePhone(input) {
  const phone = input.trim();
  if (!/^\+?[\d()\s-]+$/.test(phone)) return "";
  const digits = phone.replace(/\D/g, "");

  if (!phone.startsWith("+") && digits.length === 10) return "+7" + digits;
  if (!phone.startsWith("+") && /^[78]\d{10}$/.test(digits)) return "+7" + digits.slice(1);
  if (phone.startsWith("+") && /^[1-9]\d{6,14}$/.test(digits)) {
    if (digits.startsWith("7") && digits.length !== 11) return "";
    return "+" + digits;
  }
  return "";
}

function restoreCart(products) {
  try {
    const entries = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(entries)) return new Map();

    return new Map(entries.filter(entry => {
      if (!Array.isArray(entry)) return false;
      const [id, quantity] = entry;
      return products.has(id) && Number.isSafeInteger(quantity) && quantity > 0
        && Number.isSafeInteger(quantity * products.get(id).variant.price);
    }));
  } catch {
    return null;
  }
}

function summarizeCart(cart, products) {
  const lines = Array.from(cart, ([id, quantity]) => {
    const product = products.get(id);
    return { id, quantity, ...product, amount: product.variant.price * quantity };
  });
  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    amount: lines.reduce((sum, line) => sum + line.amount, 0),
    minimum: lines.some(line => line.variant.minimum)
  };
}

function totalLabel(minimum) {
  return minimum ? "Минимальная сумма за блюда" : "Итого за блюда";
}

function quantityButton(symbol, action, label, id) {
  const button = element("button", "icon-button", symbol);
  button.type = "button";
  button.dataset.product = id;
  button.dataset.change = action;
  button.setAttribute("aria-label", label);
  return button;
}

function quantityControls(id, label, quantity) {
  const controls = element("div", "quantity-control");
  controls.append(
    quantityButton("−", "-1", "Убрать одну порцию " + label, id),
    element("span", "quantity-value", quantity),
    quantityButton("+", "1", "Добавить порцию " + label, id)
  );
  return controls;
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
        row.dataset.searchText = searchText([dish.name, variant.label, variant.portion].filter(Boolean).join(" "));
        const details = variantDetails(variant);
        const meta = element("div", "variant-meta");
        meta.append(
          element("span", "variant-label", details),
          element("strong", "variant-price", priceText(variant.price, variant.minimum))
        );
        const id = variantKey(menu, dish, variant);
        const controls = quantityControls(id, dish.name + ", " + details, 0);
        controls.classList.add("menu-quantity");
        controls.dataset.product = id;
        row.append(meta, controls);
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

function wireCart(catalog, settings) {
  const products = new Map();
  for (const menu of catalog) {
    for (const section of menu.sections) {
      for (const dish of section.dishes) {
        for (const variant of dish.variants) {
          products.set(variantKey(menu, dish, variant), { name: dish.name, variant });
        }
      }
    }
  }

  const openButton = document.getElementById("open-cart");
  const clearButton = document.getElementById("clear-cart");
  const countNode = document.getElementById("cart-count");
  const catalogNode = document.getElementById("menu-sections");
  const announcement = document.getElementById("cart-announcement");
  const dialog = document.getElementById("cart");
  const list = document.getElementById("cart-lines");
  const empty = document.getElementById("cart-empty");
  const details = document.getElementById("cart-details");
  const amountLabel = document.getElementById("total-label");
  const amountNode = document.getElementById("total-price");
  const minimumNote = document.getElementById("minimum-note");
  const checkout = document.getElementById("checkout");
  const phone = document.getElementById("phone");
  const customerName = document.getElementById("customer-name");
  const deliveryNote = document.getElementById("delivery-note");
  const asap = document.getElementById("asap");
  const scheduled = document.getElementById("scheduled");
  const timeNote = document.getElementById("time-note");
  const slotField = document.getElementById("slot-field");
  const slotSelect = document.getElementById("slot");
  const previewButton = document.getElementById("preview-order");
  const preview = document.getElementById("order-preview");
  const previewTitle = document.getElementById("preview-title");
  const previewText = document.getElementById("preview-text");
  const clock = moscowClock(settings.timeZone);

  let cart = restoreCart(products);
  let hasStorage = cart !== null;
  cart ??= new Map();
  let displayedSlots = "";

  function clearPreview() {
    previewText.textContent = "";
    preview.hidden = true;
  }

  function refreshAvailability() {
    const availability = availableToday(new Date(), settings, clock);
    const slots = availability.slots;
    const currentSlots = slots.map(slot => slot.value).join(",");
    if (currentSlots !== displayedSlots) {
      const previous = slotSelect.value;
      const prompt = new Option("Выберите время", "", true, true);
      const availableOptions = slots.map(slot => new Option(slot.label + " МСК", slot.value));
      slotSelect.replaceChildren(prompt, ...availableOptions);
      slotSelect.value = slots.some(slot => slot.value === previous) ? previous : "";
      if (previous && !slotSelect.value) clearPreview();
      displayedSlots = currentSlots;
    }

    asap.disabled = !availability.acceptsAsap;
    scheduled.disabled = slots.length === 0;
    slotField.hidden = !scheduled.checked || !slots.length;
    slotSelect.disabled = slotField.hidden;
    slotSelect.required = !slotField.hidden;
    previewButton.disabled = cart.size === 0
      || (asap.checked ? asap.disabled : scheduled.disabled);

    if (!availability.acceptsAsap) {
      clearPreview();
      timeNote.textContent = "На сегодня приём заявок завершён.";
    } else if (scheduled.checked && !slots.length) {
      timeNote.textContent = "На сегодня слотов уже нет. Можно выбрать «Как можно скорее».";
    } else if (scheduled.checked) {
      timeNote.textContent = "Желаемое время подтверждает сотрудник при звонке.";
    } else if (availability.opensLater) {
      timeNote.textContent = "Сотрудник обработает заявку после открытия в " + availability.opensLater + " МСК.";
    } else {
      timeNote.textContent = "";
    }

    return availability;
  }

  function syncMenuQuantities() {
    for (const controls of catalogNode.querySelectorAll(".menu-quantity")) {
      const quantity = cart.get(controls.dataset.product) ?? 0;
      controls.querySelector(".quantity-value").textContent = quantity;
      controls.classList.toggle("in-cart", quantity > 0);
    }
  }

  function renderCart() {
    const summary = summarizeCart(cart, products);
    countNode.textContent = summary.count;
    countNode.hidden = summary.count === 0;
    clearButton.hidden = summary.count === 0;
    empty.hidden = summary.count > 0;
    details.hidden = summary.count === 0;
    amountLabel.textContent = totalLabel(summary.minimum);
    amountNode.textContent = rubles.format(summary.amount);
    minimumNote.hidden = !summary.minimum;
    list.replaceChildren();

    for (const line of summary.lines) {
      const { id, quantity, name, variant, amount } = line;
      const row = element("li", "cart-line");
      const info = element("div");
      info.append(
        element("h3", null, name),
        element("p", "cart-meta", variantDetails(variant) + " · " + priceText(variant.price, variant.minimum) + " за порцию")
      );

      const label = name + ", " + variantDetails(variant);
      const controls = quantityControls(id, label, quantity);
      row.append(info, controls, element("strong", "line-total", priceText(amount, variant.minimum)));
      list.append(row);
    }

    syncMenuQuantities();
    clearPreview();
    refreshAvailability();
  }

  function saveAndRenderCart() {
    if (hasStorage) {
      try {
        if (cart.size) localStorage.setItem(storageKey, JSON.stringify(Array.from(cart)));
        else localStorage.removeItem(storageKey);
      } catch {
        hasStorage = false;
      }
    }

    renderCart();
  }

  function changeQuantity(id, delta) {
    if (hasStorage) cart = restoreCart(products) ?? cart;
    const quantity = Math.max(0, (cart.get(id) ?? 0) + delta);
    if (quantity > 0) cart.set(id, quantity);
    else cart.delete(id);

    saveAndRenderCart();
    return quantity;
  }

  function openCart() {
    if (hasStorage) cart = restoreCart(products) ?? cart;
    renderCart();
    if (!dialog.open) dialog.showModal();
  }

  catalogNode.addEventListener("click", event => {
    const button = event.target.closest("button[data-product]");
    if (!button) return;
    const { product, change } = button.dataset;
    const quantity = changeQuantity(product, Number(change));
    const { name, variant } = products.get(product);
    const label = name + ", " + variantDetails(variant);
    announcement.textContent = quantity > 0
      ? label + ". В корзине " + quantity + "."
      : "Убрано из корзины. " + label + ".";
    if (quantity === 0) button.parentElement.querySelector('button[data-change="1"]').focus();
  });

  list.addEventListener("click", event => {
    const button = event.target.closest("button[data-product]");
    if (!button) return;
    const { product, change } = button.dataset;
    changeQuantity(product, Number(change));
    const nextButton = Array.from(list.querySelectorAll("button"))
      .find(node => node.dataset.product === product && node.dataset.change === change);
    (nextButton || list.querySelector("button") || dialog.querySelector(".close-button")).focus();
  });

  openButton.disabled = false;
  openButton.addEventListener("click", openCart);
  clearButton.addEventListener("click", () => {
    cart.clear();
    saveAndRenderCart();
    announcement.textContent = "Корзина очищена.";
    openButton.focus();
  });
  window.addEventListener("storage", event => {
    if (!hasStorage || (event.key !== storageKey && event.key !== null)) return;
    cart = restoreCart(products) ?? cart;
    renderCart();
  });

  checkout.addEventListener("input", event => {
    if (event.target === phone || event.target === customerName) event.target.setCustomValidity("");
    clearPreview();
    deliveryNote.hidden = checkout.elements.method.value !== "delivery";
    refreshAvailability();
  });

  checkout.addEventListener("submit", event => {
    event.preventDefault();
    const availability = refreshAvailability();
    const desiredSlot = availability.slots.find(slot => slot.value === slotSelect.value);
    if (!cart.size || (scheduled.checked ? !desiredSlot : !availability.acceptsAsap)) {
      if (scheduled.checked && !scheduled.disabled) slotSelect.reportValidity();
      return;
    }

    const normalized = normalizePhone(phone.value);
    const name = customerName.value.trim();
    customerName.setCustomValidity(name ? "" : "Введите имя.");
    phone.setCustomValidity(normalized ? "" : "Введите телефон с кодом города или оператора.");
    if (!checkout.reportValidity()) return;

    const summary = summarizeCart(cart, products);
    const method = checkout.querySelector('input[name="method"]:checked').labels[0].textContent.trim();
    const date = availability.date.split("-").reverse().join(".");
    const timing = scheduled.checked ? date + " к " + desiredSlot.label + " МСК" : date + ", как можно скорее";
    const lines = summary.lines.map(({ name, variant, quantity, amount }) => (
      name + ", " + variantDetails(variant) + " — " + quantity + " × "
      + priceText(variant.price, variant.minimum) + " = " + priceText(amount, variant.minimum)
    ));

    previewText.textContent = [
      "Имя — " + name,
      "Телефон — " + normalized,
      "Получение — " + method,
      "Время — " + timing,
      "",
      ...lines,
      "",
      totalLabel(summary.minimum) + " — " + rubles.format(summary.amount),
      ...(summary.minimum ? ["Точную сумму назовём при звонке."] : []),
      ...(checkout.elements.method.value === "delivery" ? ["Условия доставки уточняются при звонке."] : [])
    ].join("\n");
    preview.hidden = false;
    previewTitle.focus();
  });

  window.setInterval(() => {
    if (dialog.open && cart.size) refreshAvailability();
  }, 30_000);

  renderCart();
  return { openCart, syncMenuQuantities };
}

function menuIdForLocation() {
  return new URLSearchParams(location.search).get("menu") === "sushi" ? "sushi" : "main";
}

function start(catalog, settings) {
  if (!Number.isInteger(settings.slotIntervalMinutes) || settings.slotIntervalMinutes < 1
    || !Number.isInteger(settings.minimumLeadTimeMinutes) || settings.minimumLeadTimeMinutes < 0) {
    throw new Error("Invalid ordering settings");
  }
  const menus = new Map(catalog.map(menu => [menu.id, menu]));
  const searchInput = document.getElementById("dish-search");
  renderMenu(menus.get(menuIdForLocation()));
  const { openCart, syncMenuQuantities } = wireCart(catalog, settings);
  searchInput.addEventListener("input", () => filterMenu(searchInput.value));

  function switchMenu(menuId) {
    if (document.documentElement.dataset.menu === menuId) return;
    renderMenu(menus.get(menuId));
    searchInput.value = "";
    filterMenu("");
    syncMenuQuantities();
  }

  document.querySelector(".menu-switch").addEventListener("click", event => {
    const link = event.target.closest("a[data-menu-link]");
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (location.href !== link.href) history.pushState(null, "", link.href);
    switchMenu(link.dataset.menuLink);
    window.scrollTo(0, 0);
  });
  window.addEventListener("popstate", () => switchMenu(menuIdForLocation()));

  document.getElementById("menu-search").hidden = false;
  document.getElementById("menu-status").hidden = true;
  if (new URLSearchParams(location.search).get("cart") === "1") openCart();
}

try {
  start(provenceCatalog, provenceOrdering);
} catch {
  document.getElementById("menu-pdf").href = "menus/" + menuIdForLocation() + ".pdf";
  document.getElementById("menu-status").textContent = "Не удалось загрузить меню. Обновите страницу или откройте PDF.";
}
