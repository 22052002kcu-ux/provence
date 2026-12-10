const promotionsSection = document.getElementById("promotions");
const promotionList = document.getElementById("promotion-list");
const cardTemplate = document.getElementById("promotion-card");
const carouselControls = document.getElementById("carousel-controls");
const previous = document.getElementById("previous-promotion");
const next = document.getElementById("next-promotion");
const dialog = document.getElementById("promotion-dialog");
const dialogTitle = document.getElementById("promotion-dialog-title");
const dialogDetails = document.getElementById("promotion-details");
const dialogAction = document.getElementById("promotion-action");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let visibleCards = [];
let visibilityTimer;
let dialogTrigger;

function getActionUrl(action) {
  if (!action?.href) return null;

  try {
    const url = new URL(action.href);
    return ["https:", "http:", "tel:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function openPromotion(promotion, button) {
  dialogTitle.textContent = promotion.title;
  // The markup comes from the site's local promotions.js, like the text in index.html.
  dialogDetails.innerHTML = promotion.details;
  const actionUrl = getActionUrl(promotion.action);
  dialogAction.hidden = !actionUrl;
  if (actionUrl) {
    dialogAction.href = actionUrl;
    dialogAction.target = actionUrl.startsWith("tel:") ? "_self" : "_blank";
    dialogAction.textContent = promotion.action.label;
  }
  dialogTrigger = button;
  dialog.showModal();
  dialog.scrollTop = 0;
}

const cards = promotions.map((promotion) => {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  const button = card.querySelector("button");
  const image = card.querySelector("img");
  const title = card.querySelector(".promotion-title");
  const summary = card.querySelector(".promotion-summary");
  image.hidden = !promotion.image;
  if (promotion.image) image.src = promotion.image;
  title.textContent = promotion.title;
  summary.textContent = promotion.summary;
  button.addEventListener("click", () => openPromotion(promotion, button));
  promotionList.append(card);

  return {
    card,
    start: promotion.startsAt == null ? -Infinity : Date.parse(promotion.startsAt),
    end: promotion.endsAt == null ? Infinity : Date.parse(promotion.endsAt),
  };
});

function updateControls() {
  const maxScroll = promotionList.scrollWidth - promotionList.clientWidth;
  const offset = promotionList.scrollLeft;
  carouselControls.hidden = visibleCards.length <= 1 || maxScroll <= 2;
  previous.setAttribute("aria-disabled", String(offset <= 2));
  next.setAttribute("aria-disabled", String(offset >= maxScroll - 2));
}

function moveCarousel(button, direction) {
  if (button.getAttribute("aria-disabled") === "true" || !visibleCards.length) return;

  const cardWidth = visibleCards[0].getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(promotionList).columnGap);
  const step = cardWidth + gap;
  const offset = promotionList.scrollLeft;
  const target = direction > 0
    ? Math.floor((offset + 2) / step) + 1
    : Math.ceil((offset - 2) / step) - 1;

  promotionList.scrollTo({
    left: target * step,
    behavior: reduceMotion.matches ? "instant" : "smooth",
  });
}

function updateVisibility() {
  window.clearTimeout(visibilityTimer);
  const now = Date.now();
  const focusedCard = document.activeElement?.closest(".promotion");
  visibleCards = [];
  let nextChange = Infinity;

  for (const { card, start, end } of cards) {
    card.hidden = !(start <= now && now < end);
    if (!card.hidden) visibleCards.push(card);
    if (start > now) nextChange = Math.min(nextChange, start);
    if (end > now) nextChange = Math.min(nextChange, end);
  }

  promotionsSection.hidden = visibleCards.length === 0;
  promotionList.classList.toggle("is-single", visibleCards.length === 1);
  updateControls();

  if (focusedCard?.hidden) {
    const fallback = visibleCards[0]?.querySelector("button") ?? document.querySelector(".site-nav a[href='#about']");
    fallback.focus();
  }

  if (Number.isFinite(nextChange)) {
    // Keep longer dates within the browser's setTimeout delay limit.
    visibilityTimer = window.setTimeout(updateVisibility, Math.min(nextChange - now, 2_147_483_647));
  }
}

previous.addEventListener("click", () => moveCarousel(previous, -1));
next.addEventListener("click", () => moveCarousel(next, 1));
promotionList.addEventListener("scroll", updateControls, { passive: true });
new ResizeObserver(updateControls).observe(promotionList);

dialog.addEventListener("close", () => {
  const fallback = visibleCards[0]?.querySelector("button") ?? document.querySelector(".site-nav a[href='#about']");
  const trigger = dialogTrigger.closest(".promotion").hidden ? fallback : dialogTrigger;
  trigger.focus();
});

window.addEventListener("pageshow", updateVisibility);
window.addEventListener("focus", updateVisibility);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateVisibility();
});

updateVisibility();
