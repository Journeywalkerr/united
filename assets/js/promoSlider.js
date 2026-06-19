/* promoSlider.js — Promotional image carousel (powered by Glide.js) */

"use strict";

let globalGlide = null;

document.addEventListener("DOMContentLoaded", function () {

  /* ------------------------------------------------------------------
     Autoplay preference
     Persisted in localStorage so the user's last play/pause choice
     survives page reloads. Defaults to "paused" when the OS has
     prefers-reduced-motion enabled.
  ------------------------------------------------------------------ */
  let autoplayState = localStorage.getItem("promoSliderAutoplay");

  if (!autoplayState) {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    autoplayState = prefersReducedMotion ? "paused" : "playing";
    localStorage.setItem("promoSliderAutoplay", autoplayState);
  }


  /* ------------------------------------------------------------------
     togglePlayPauseIcons
     Shows the correct icon inside the play/pause toggle button.
  ------------------------------------------------------------------ */
  function togglePlayPauseIcons(state) {
    const playIcon  = document.getElementById("playIcon");
    const pauseIcon = document.getElementById("pauseIcon");

    if (state === "paused") {
      playIcon.style.display  = "block";
      pauseIcon.style.display = "none";
    } else {
      playIcon.style.display  = "none";
      pauseIcon.style.display = "block";
    }
  }

  togglePlayPauseIcons(autoplayState);


  /* ------------------------------------------------------------------
     Glide initialisation
  ------------------------------------------------------------------ */
  const slider      = document.querySelector(".promoSlider");
  const sliderSpeed = 6000; // ms between auto-advances

  const glide = new Glide(slider, {
    type:              "carousel",
    startAt:           0,
    gap:               0,
    perView:           1,
    autoplay:          autoplayState === "paused" ? false : sliderSpeed,
    animationDuration: 750,
    hoverpause:        false
  });

  globalGlide = glide;


  /* ------------------------------------------------------------------
     Bullet navigation — keep active class in sync with current slide
  ------------------------------------------------------------------ */
  glide.on(["mount.after", "run"], function () {
    const bullets = slider.querySelectorAll(".promoSliderControls_bullet");
    bullets.forEach(function (bullet, index) {
      bullet.classList.toggle(
        "promoSliderControls_bullet--active",
        index === glide.index
      );
    });
  });

  glide.mount();

  // Force a recalculation after mount so dimensions are correct.
  setTimeout(function () {
    glide.update();
  }, 125);

  // Re-calculate once all slide images have finished loading.
  if (typeof imagesLoaded !== "undefined") {
    imagesLoaded(document.querySelector(".promoSlider"), function () {
      glide.update();
    });
  }


  /* ------------------------------------------------------------------
     Bullet click handlers
     Prevents rapid double-clicks by disabling all bullets while the
     slide transition is in progress.
  ------------------------------------------------------------------ */
  const bullets   = document.querySelectorAll(".promoSliderControls_bullet");
  let isAnimating = false;

  bullets.forEach(function (bullet, index) {
    bullet.addEventListener("click", function () {
      if (isAnimating) return;
      isAnimating = true;

      bullets.forEach(function (b) { b.setAttribute("disabled", "disabled"); });

      glide.go("=" + index);

      bullets.forEach(function (b) {
        b.classList.remove("promoSliderControls_bullet--active");
      });
      bullet.classList.add("promoSliderControls_bullet--active");
      bullet.blur();
    });
  });

  glide.on("run.after", function () {
    isAnimating = false;
    bullets.forEach(function (b) { b.removeAttribute("disabled"); });
  });


  /* ------------------------------------------------------------------
     Play / pause toggle
  ------------------------------------------------------------------ */
  function handlePlayToggle() {
    const isRunning = glide.settings.autoplay !== false;

    if (isRunning) {
      glide.update({ autoplay: false });
      localStorage.setItem("promoSliderAutoplay", "paused");
      togglePlayPauseIcons("paused");
    } else {
      glide.update({ autoplay: sliderSpeed });
      localStorage.setItem("promoSliderAutoplay", "playing");
      togglePlayPauseIcons("playing");
    }
  }

  document
    .getElementById("togglePromoSlider")
    .addEventListener("click", handlePlayToggle);
});
