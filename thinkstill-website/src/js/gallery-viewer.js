export function initGalleryViewer() {
  const tracks = document.querySelectorAll("#gallery .stagger, .site-gallery");
  if (!tracks.length) return;

  const dialog = document.createElement("dialog");
  dialog.className = "photo-viewer";
  dialog.setAttribute("aria-label", "Photo viewer");

  const closeButton = document.createElement("button");
  closeButton.className = "photo-viewer-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Close photo viewer");
  closeButton.textContent = "×";

  const figure = document.createElement("figure");
  const image = document.createElement("img");
  const caption = document.createElement("figcaption");
  figure.append(image, caption);
  dialog.append(closeButton, figure);
  document.body.append(dialog);

  let activePhoto = null;
  const openPhoto = (photo) => {
    const description =
      photo.getAttribute("aria-label") ||
      photo.querySelector(".cap")?.textContent.trim() ||
      "";
    image.src = photo.dataset.src;
    image.alt = description;
    caption.textContent = description;
    activePhoto = photo;
    dialog.showModal();
  };

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    dialog.close();
  });
  dialog.addEventListener("close", () => {
    image.removeAttribute("src");
    activePhoto?.focus();
    activePhoto = null;
  });

  tracks.forEach((track) => {
    track.querySelectorAll(".photo[data-src]").forEach((photo) => {
      photo.setAttribute("role", "button");
      photo.setAttribute("aria-haspopup", "dialog");
      if (!photo.hasAttribute("tabindex")) photo.tabIndex = 0;
    });

    track.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const photo = event.target.closest(".photo[data-src]");
      if (photo && track.contains(photo)) openPhoto(photo);
    });

    track.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (!(event.target instanceof Element)) return;
      const photo = event.target.closest(".photo[data-src]");
      if (!photo || !track.contains(photo)) return;
      event.preventDefault();
      openPhoto(photo);
    });
  });
}
