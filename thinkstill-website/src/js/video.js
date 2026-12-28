/* Hero video: a dark placeholder shows until the video file exists, then the video plays silently on loop. */
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initVideo() {
  document.querySelectorAll("[data-video]").forEach((box) => {
    const sources = box.dataset.video.split(/\s+/).filter(Boolean);
    const label = document.createElement("span");
    label.className = "ph-label";
    label.textContent = "Add public" + sources[0];
    box.prepend(label);

    const video = document.createElement("video");
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    video.tabIndex = -1;
    video.setAttribute("aria-hidden", "true");
    if (box.dataset.poster) video.poster = box.dataset.poster;
    sources.forEach((src) => {
      const source = document.createElement("source");
      source.src = src;
      source.type = src.endsWith(".webm") ? "video/webm" : "video/mp4";
      video.append(source);
    });

    video.addEventListener(
      "canplay",
      () => {
        box.prepend(video);
        box.classList.add("has-video");
        if (!reduceMotion()) video.play().catch(() => {});
      },
      { once: true },
    );
    video.load();
  });
}
