/* No analytics, cookies, forms, or storage. YouTube loads only after a click. */
(() => {
  "use strict";
  const config = window.AGNTID_EVENT || {};
  function httpsUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value.trim());
      return url.protocol === "https:" && !url.username && !url.password ? url : null;
    } catch { return null; }
  }
  function youtubeId(value) {
    if (typeof value !== "string") return null;
    const raw = value.trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
    const url = httpsUrl(raw);
    if (!url) return null;
    const host = url.hostname.toLowerCase();
    let id;
    if (host === "youtu.be") id = url.pathname.slice(1).split("/")[0];
    else if (["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"].includes(host)) {
      id = url.searchParams.get("v") || url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];
    }
    return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? id : null;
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
  function video(key, value, title) {
    const id = youtubeId(value);
    if (!id) return;
    const stage = document.getElementById(`${key}-player`);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "load-video";
    button.setAttribute("aria-label", `Load ${title} from YouTube`);
    const content = document.createElement("span");
    content.className = "video-placeholder";
    const play = document.createElement("span");
    play.className = "play-symbol";
    play.textContent = "▶";
    play.setAttribute("aria-hidden", "true");
    const heading = document.createElement("strong");
    heading.textContent = title;
    const caption = document.createElement("span");
    caption.className = "coming";
    caption.textContent = "Load video";
    const note = document.createElement("span");
    note.className = "load-note";
    note.textContent = "Loads a YouTube player when clicked";
    content.append(play, heading, caption, note);
    button.append(content);
    button.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`;
      iframe.title = title;
      iframe.allow = "encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.tabIndex = 0;
      stage.replaceChildren(iframe);
      iframe.focus();
    }, { once: true });
    stage.replaceChildren(button);
    document.getElementById(`${key}-fallback`).append(link(`https://www.youtube.com/watch?v=${id}`, "Watch on YouTube ↗", "text-link"));
  }
  video("intro", config.introVideo, "Introduction to AgntID");
  video("challenge", config.challengeVideo, "The challenge, explained");
  [
    ["discord-action", config.discordUrl, "Join Discord ↗", ["discord.gg", "discord.com"]],
    ["teams-action", config.teamsUrl, "Join Microsoft Teams ↗", ["teams.microsoft.com", "teams.live.com", "teams.cloud.microsoft", "aka.ms"]],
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
  if (typeof config.announcement === "string" && config.announcement.trim()) document.getElementById("announcement").textContent = config.announcement;
})();
