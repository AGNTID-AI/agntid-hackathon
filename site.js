/* No analytics, cookies, forms, or storage. */
(() => {
  "use strict";
  const config = window.AGNTID_EVENT || {};
  const themeToggle = document.querySelector(".theme-toggle");
  themeToggle.addEventListener("click", () => {
    const useDark = document.documentElement.dataset.theme !== "dark";
    if (useDark) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    themeToggle.setAttribute("aria-pressed", String(useDark));
    themeToggle.setAttribute("aria-label", `Switch to ${useDark ? "light" : "dark"} theme`);
    themeToggle.querySelector(".theme-label").textContent = `${useDark ? "Light" : "Dark"} theme`;
    document.querySelector('meta[name="theme-color"]').content = useDark ? "#0a0b0d" : "#f6f8f6";
  });
  function httpsUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value.trim());
      return url.protocol === "https:" && !url.username && !url.password ? url : null;
    } catch { return null; }
  }
  function link(href, label, className) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    a.className = className;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }
  const categoryDetailHost = document.querySelector(".category-detail-host");
  const categoryCards = [...document.querySelectorAll(".category-card")];
  const mobileCategories = window.matchMedia("(max-width: 760px)");
  function placeCategoryDetail(card, detail) {
    if (mobileCategories.matches) card.after(detail);
    else categoryDetailHost.append(detail);
  }
  function toggleCategory(card) {
    const button = card.querySelector(".category-toggle");
    const willExpand = button.getAttribute("aria-expanded") !== "true";
    categoryCards.forEach((item) => {
      const itemButton = item.querySelector(".category-toggle");
      const itemDetail = document.getElementById(itemButton.getAttribute("aria-controls"));
      itemButton.setAttribute("aria-expanded", "false");
      item.classList.remove("is-expanded");
      item.querySelector(".category-explore").textContent = "Explore this category ↓";
      itemDetail.hidden = true;
    });
    if (!willExpand) return;
    const detail = document.getElementById(button.getAttribute("aria-controls"));
    placeCategoryDetail(card, detail);
    button.setAttribute("aria-expanded", "true");
    card.classList.add("is-expanded");
    card.querySelector(".category-explore").textContent = "Close category ↑";
    detail.hidden = false;
  }
  categoryCards.forEach((card) => card.querySelector(".category-toggle").addEventListener("click", () => toggleCategory(card)));
  mobileCategories.addEventListener("change", () => {
    const activeCard = categoryCards.find((card) => card.classList.contains("is-expanded"));
    if (!activeCard) return;
    const control = activeCard.querySelector(".category-toggle").getAttribute("aria-controls");
    placeCategoryDetail(activeCard, document.getElementById(control));
  });
  [
    ["slack-action", config.slackUrl, "Join the Slack workspace ↗", ["join.slack.com", "slack.com"]],
    ["submission-action", config.submissionUrl, "Submit via Google Form ↗", ["forms.gle", "docs.google.com", "forms.google.com"]]
  ].forEach(([target, value, label, hosts]) => {
    const url = httpsUrl(value);
    if (url && hosts.includes(url.hostname.toLowerCase())) {
      document.getElementById(target).replaceChildren(link(url.href, label, "button primary"));
    }
  });
  const guide = httpsUrl(config.gettingStartedUrl);
  if (guide) document.getElementById("setup-resource").append(link(guide.href, "Open the getting started guide ↗", "text-link"));
  if (typeof config.submissionDeadline === "string" && config.submissionDeadline.trim()) document.getElementById("deadline").textContent = config.submissionDeadline;
})();
