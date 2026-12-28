/* Gallery slider arrows */
export function initUI() {
  document.querySelectorAll("[data-slider]").forEach((root) => {
    const track = root.querySelector(".stagger");
    const previous = root.querySelector("[data-slide='prev']");
    const next = root.querySelector("[data-slide='next']");
    const controls = root.querySelector(".arrows");
    if (!track || !previous || !next || !controls) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let pages = [];
    let mobile = matchMedia("(max-width: 639px)");
    const pageLeft = (page) =>
      page.getBoundingClientRect().left -
      track.getBoundingClientRect().left +
      track.scrollLeft;

    const getCurrentPage = () =>
      pages.reduce(
        (closest, page, index) =>
          Math.abs(pageLeft(page) - track.scrollLeft) <
          Math.abs(pageLeft(pages[closest]) - track.scrollLeft)
            ? index
            : closest,
        0,
      );

    const packPage = (photos) => {
      const occupied = Array.from({ length: 2 }, () => Array(12).fill(false));
      const placements = [];
      const firstFreeCell = () => {
        for (let row = 0; row < 2; row++) {
          for (let column = 0; column < 12; column++) {
            if (!occupied[row][column]) return { row, column };
          }
        }
        return null;
      };
      const place = (index) => {
        const cell = firstFreeCell();
        if (index === photos.length) return cell === null ? placements : null;
        if (!cell) return null;

        const photo = photos[index];
        const orientation = photo.dataset.orientation || "square";
        const small = photo.dataset.small === "true";
        const preferredWidth = small ? 3 : orientation === "landscape" ? 6 : 4;
        const minWidth = small ? 2 : 3;
        const widths = Array.from(
          { length: 13 - minWidth },
          (_, offset) => minWidth + offset,
        ).sort(
          (a, b) =>
            Math.abs(a - preferredWidth) - Math.abs(b - preferredWidth) || a - b,
        );
        const rowSpans = orientation === "portrait" ? [2] : [1, 2];

        for (const rowSpan of rowSpans) {
          if (cell.row + rowSpan > 2) continue;
          for (const columnSpan of widths) {
            if (cell.column + columnSpan > 12) continue;
            let available = true;
            for (let row = cell.row; row < cell.row + rowSpan; row++) {
              for (
                let column = cell.column;
                column < cell.column + columnSpan;
                column++
              ) {
                if (occupied[row][column]) available = false;
              }
            }
            if (!available) continue;

            for (let row = cell.row; row < cell.row + rowSpan; row++) {
              for (
                let column = cell.column;
                column < cell.column + columnSpan;
                column++
              ) {
                occupied[row][column] = true;
              }
            }
            placements.push({ photo, columnSpan, rowSpan });
            const result = place(index + 1);
            if (result) return result;
            placements.pop();
            for (let row = cell.row; row < cell.row + rowSpan; row++) {
              for (
                let column = cell.column;
                column < cell.column + columnSpan;
                column++
              ) {
                occupied[row][column] = false;
              }
            }
          }
        }
        return null;
      };

      return place(0);
    };

    const makePages = (photos) => {
      if (mobile.matches) {
        return photos.map((photo) => {
          const page = document.createElement("div");
          page.className = "gallery-page gallery-page-mobile";
          photo.style.gridColumn = "1";
          photo.style.gridRow = "1";
          page.append(photo);
          return page;
        });
      }

      const result = [];
      for (let start = 0; start < photos.length; ) {
        const remaining = photos.length - start;
        let pagePhotos;
        let placements;
        for (let count = Math.min(4, remaining); count > 0; count--) {
          if (remaining - count === 1 && count > 2) continue;
          const candidate = photos.slice(start, start + count);
          const layout = packPage(candidate);
          if (layout) {
            pagePhotos = candidate;
            placements = layout;
            break;
          }
        }
        if (!pagePhotos) {
          pagePhotos = photos.slice(start, start + 1);
          placements = packPage(pagePhotos);
        }

        const page = document.createElement("div");
        page.className = "gallery-page";
        placements.forEach(({ photo, columnSpan, rowSpan }) => {
          photo.style.gridColumn = `span ${columnSpan}`;
          photo.style.gridRow = `span ${rowSpan}`;
          page.append(photo);
        });
        result.push(page);
        start += pagePhotos.length;
      }
      return result;
    };

    const rebuildPages = () => {
      const photos = [...track.querySelectorAll(".photo")];
      const oldPage = pages[getCurrentPage()];
      const anchorPhoto = oldPage?.querySelector(".photo");
      pages = makePages(photos);
      track.replaceChildren(...pages);
      const anchorPage = pages.find((page) => page.contains(anchorPhoto));
      if (anchorPage) track.scrollLeft = pageLeft(anchorPage);
      updateControls();
    };

    const updateControls = () => {
      const currentPage = getCurrentPage();
      controls.hidden = pages.length <= 1;
      previous.disabled = currentPage <= 0;
      next.disabled = currentPage >= pages.length - 1;
    };
    const move = (direction) => {
      const target = pages[getCurrentPage() + direction];
      if (!target) return;
      track.scrollTo({
        left: pageLeft(target),
        behavior: reducedMotion.matches ? "auto" : "smooth",
      });
    };

    previous.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    track.addEventListener("scroll", updateControls, { passive: true });
    root.addEventListener("photo:loaded", rebuildPages);
    track.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    });

    let drag = null;
    track.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        scrollLeft: track.scrollLeft,
        active: false,
      };
    });
    track.addEventListener("pointermove", (event) => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!drag.active) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          drag = null;
          return;
        }
        drag.active = true;
        track.setPointerCapture(event.pointerId);
        track.classList.add("dragging");
      }
      event.preventDefault();
      track.scrollLeft = drag.scrollLeft - dx;
    });
    const endDrag = (event) => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      if (drag.active && track.hasPointerCapture(event.pointerId)) {
        track.releasePointerCapture(event.pointerId);
      }
      track.classList.remove("dragging");
      drag = null;
    };
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("lostpointercapture", endDrag);
    let resizeFrame = 0;
    window.addEventListener("resize", () => {
      if (resizeFrame) cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        rebuildPages();
      });
    });
    rebuildPages();
    updateControls();
  });
}
