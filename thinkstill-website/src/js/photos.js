/* Photo placeholders: blank boxes that are replaced by real images in /public/images when they exist */
export function attachPhoto(el) {
  if (el.dataset.ready) return;
  el.dataset.ready = "1";
  const name = el.dataset.name || "photo.jpg";
  if (!el.offsetWidth || el.offsetWidth > 110) {
    const label = document.createElement("span");
    label.className = "ph-label";
    label.textContent = "Add public/images/" + name;
    el.append(label);
  }
  if (!el.dataset.src) return;
  const img = new Image();
  img.onload = () => {
    const ratio = img.naturalWidth / img.naturalHeight;
    const orientation = ratio > 1.2 ? "landscape" : ratio < 0.8 ? "portrait" : "square";
    el.dataset.orientation = orientation;
    el.dataset.width = String(img.naturalWidth);
    el.dataset.height = String(img.naturalHeight);
    el.dataset.small = String(img.naturalWidth < 900 || img.naturalHeight < 700);
    el.classList.remove("tile-wide", "tile-tall", "tile-standard", "tile-small");
    const tileClass =
      orientation === "landscape"
        ? "tile-wide"
        : orientation === "portrait"
          ? "tile-tall"
          : "tile-standard";
    el.classList.add(tileClass);
    if (el.dataset.small === "true") el.classList.add("tile-small");
    img.className = "real";
    img.alt = el.getAttribute("aria-label") || "";
    img.loading = "lazy";
    el.prepend(img);
    el.classList.add("has-real");
    el.dispatchEvent(new Event("photo:loaded", { bubbles: true }));
  };
  img.src = el.dataset.src;
}

export function initPhotos() {
  document.querySelectorAll(".photo[data-src]").forEach(attachPhoto);
}
