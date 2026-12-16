(() => {
  const slides = Array.from(document.querySelectorAll("#deck > .slide"));
  const params = new URLSearchParams(window.location.search);
  const isPresenter = params.has("presenter");
  const counter = document.querySelector("#slide-counter");
  const progress = document.querySelector("#progress-bar");
  const presenter = document.querySelector("#presenter");
  const presenterTitle = document.querySelector("#presenter-title");
  const presenterCount = document.querySelector("#presenter-count");
  const presenterTimer = document.querySelector("#presenter-timer-value");
  const presenterNotes = document.querySelector("#presenter-notes-copy");
  const currentPreview = document.querySelector("#current-preview");
  const nextPreview = document.querySelector("#next-preview");
  const nextTitle = document.querySelector("#next-title");
  const helpDialog = document.querySelector("#help-dialog");
  const channel = "BroadcastChannel" in window
    ? new BroadcastChannel("sparkle-bureaucracy-graduation-talk")
    : null;

  let current = readHash();
  let touchStartX = null;
  const presenterStartedAt = Date.now();

  slides.forEach((slide, index) => {
    if (!slide.classList.contains("slide-thanks")) {
      const stars = document.createElement("div");
      stars.className = "shooting-stars";
      stars.setAttribute("aria-hidden", "true");
      stars.innerHTML = "<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>";
      slide.prepend(stars);
    }

    if (slide.classList.contains("slide-thanks")) return;

    const rail = document.createElement("aside");
    rail.className = "slide-rail";
    rail.setAttribute("aria-hidden", "true");
    rail.innerHTML = `
      <div class="slide-rail-current">
        <span>${formatNumber(index + 1)}</span>
      </div>
    `;
    slide.prepend(rail);
  });

  function clamp(value, minimum, maximum) {
    return Math.min(Math.max(value, minimum), maximum);
  }

  function readHash() {
    const parsed = Number.parseInt(window.location.hash.replace("#", ""), 10);
    return Number.isFinite(parsed) ? clamp(parsed - 1, 0, slides.length - 1) : 0;
  }

  function formatNumber(value) {
    return String(value).padStart(2, "0");
  }

  function updatePresenterTimer() {
    if (!isPresenter || !presenterTimer) return;
    const totalSeconds = Math.floor((Date.now() - presenterStartedAt) / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    presenterTimer.textContent = hours > 0
      ? `${hours}:${formatNumber(minutes)}:${formatNumber(seconds)}`
      : `${formatNumber(minutes)}:${formatNumber(seconds)}`;
  }

  function syncHash() {
    const url = new URL(window.location.href);
    url.hash = String(current + 1);
    window.history.replaceState(null, "", url);
  }

  function broadcastSlide() {
    channel?.postMessage({ type: "slide", index: current });
  }

  function showSlide(index, options = {}) {
    current = clamp(index, 0, slides.length - 1);

    slides.forEach((slide, slideIndex) => {
      const isCurrent = slideIndex === current;
      slide.classList.toggle("is-active", isCurrent);
      slide.setAttribute("aria-hidden", String(!isCurrent));
    });

    const display = `${formatNumber(current + 1)} / ${formatNumber(slides.length)}`;
    counter.textContent = display;
    progress.style.width = `${((current + 1) / slides.length) * 100}%`;
    syncHash();

    if (isPresenter) {
      renderPresenter();
    }

    if (options.broadcast !== false) {
      broadcastSlide();
    }
  }

  function renderPreview(container, slide) {
    container.replaceChildren();

    if (!slide) {
      const end = document.createElement("div");
      end.className = "preview-end";
      end.textContent = "End of deck";
      container.append(end);
      return;
    }

    const stage = document.createElement("div");
    stage.className = "preview-stage";
    const clone = slide.cloneNode(true);
    clone.querySelector(".notes")?.remove();
    clone.classList.add("is-active");
    clone.setAttribute("aria-hidden", "false");
    stage.append(clone);
    container.append(stage);

    const scale = container.clientWidth / 1600;
    stage.style.transform = `scale(${scale})`;
  }

  function renderPresenter() {
    const slide = slides[current];
    const following = slides[current + 1];
    const notes = slide.querySelector(".notes");

    presenterTitle.textContent = slide.dataset.title;
    presenterCount.textContent = `${formatNumber(current + 1)} / ${formatNumber(slides.length)}`;
    presenterNotes.innerHTML = notes?.innerHTML || "<p>No speaker notes for this slide.</p>";
    nextTitle.textContent = following?.dataset.title || "End of deck";
    renderPreview(currentPreview, slide);
    renderPreview(nextPreview, following);
  }

  function resizeStage() {
    if (isPresenter) {
      renderPreview(currentPreview, slides[current]);
      renderPreview(nextPreview, slides[current + 1]);
      return;
    }

    const scale = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    document.documentElement.style.setProperty("--stage-scale", scale.toFixed(5));
  }

  function changeSlide(direction) {
    showSlide(current + direction);
  }

  function openPresenter() {
    const url = new URL(window.location.href);
    url.searchParams.set("presenter", "1");
    url.hash = String(current + 1);
    window.open(url, "sparkle-bureaucracy-presenter", "popup,width=1500,height=980")?.focus();
  }

  async function toggleFullscreen() {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await document.documentElement.requestFullscreen();
  }

  function toggleHelp() {
    if (helpDialog.open) {
      helpDialog.close();
    } else {
      helpDialog.showModal();
    }
  }

  function handleAction(action) {
    if (action === "previous") changeSlide(-1);
    if (action === "next") changeSlide(1);
    if (action === "presenter") openPresenter();
    if (action === "fullscreen") toggleFullscreen();
    if (action === "help") toggleHelp();
  }

  document.addEventListener("click", (event) => {
    const control = event.target.closest("[data-action]");
    if (control) handleAction(control.dataset.action);
  });

  document.addEventListener("keydown", (event) => {
    if (event.target.matches("input, textarea, select")) return;

    if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) {
      event.preventDefault();
      changeSlide(1);
      return;
    }

    if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) {
      event.preventDefault();
      changeSlide(-1);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      showSlide(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      showSlide(slides.length - 1);
      return;
    }

    if (event.key.toLowerCase() === "p" && !isPresenter) openPresenter();
    if (event.key.toLowerCase() === "f") toggleFullscreen();
    if (event.key === "?") toggleHelp();
  });

  document.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0]?.clientX ?? null;
  }, { passive: true });

  document.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const distance = (event.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 55) return;
    changeSlide(distance < 0 ? 1 : -1);
  }, { passive: true });

  window.addEventListener("hashchange", () => {
    showSlide(readHash());
  });

  window.addEventListener("resize", resizeStage);

  if (channel) {
    channel.addEventListener("message", (event) => {
      if (event.data?.type === "slide" && Number.isInteger(event.data.index)) {
        showSlide(event.data.index, { broadcast: false });
      }
      if (event.data?.type === "request-state" && !isPresenter) {
        broadcastSlide();
      }
    });
  }

  if (isPresenter) {
    document.body.classList.add("presenter-mode");
    presenter.hidden = false;
    updatePresenterTimer();
    window.setInterval(updatePresenterTimer, 1000);
    channel?.postMessage({ type: "request-state" });
  }

  showSlide(current, { broadcast: false });
  resizeStage();
})();
