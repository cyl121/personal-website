(function () {
  "use strict";

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover =
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* 1. Apple Chapter Scroll-Reveal Choreography */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      reveals.forEach(function (el) {
        io.observe(el);
      });
    }
  }

  /* 2. Liquid Glass Edge Rim Refraction & Planar Bevel Angle */
  if (canHover && !prefersReducedMotion) {
    var surfaces = document.querySelectorAll(
      ".glass-tile, .inspector, .entry-spotlight-row"
    );

    surfaces.forEach(function (el) {
      var rafId = 0;
      var lastX = 0;
      var lastY = 0;
      var lastAngle = 135;

      var flush = function () {
        rafId = 0;
        el.style.setProperty("--mx", lastX + "px");
        el.style.setProperty("--my", lastY + "px");
        el.style.setProperty("--rim-angle", lastAngle + "deg");
        el.style.setProperty("--glint-opacity", "1");
      };

      el.addEventListener("pointermove", function (e) {
        var rect = el.getBoundingClientRect();
        lastX = Math.round(e.clientX - rect.left);
        lastY = Math.round(e.clientY - rect.top);
        var dx = lastX - rect.width / 2;
        var dy = lastY - rect.height / 2;
        lastAngle = Math.round(Math.atan2(-dx, dy) * (180 / Math.PI));
        if (!rafId) {
          rafId = window.requestAnimationFrame(flush);
        }
      });

      el.addEventListener("pointerleave", function () {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        el.style.setProperty("--glint-opacity", "0");
      });
    });
  }

  /* 3. Apple Spring Sliding Segmented Control for RAG Inspector */
  var tabLists = document.querySelectorAll(".inspector-tabs");
  tabLists.forEach(function (list) {
    var tabs = list.querySelectorAll(".inspector-tab");
    if (!tabs.length) return;

    var thumb = document.createElement("span");
    thumb.className = "seg-thumb";
    thumb.setAttribute("aria-hidden", "true");
    list.insertBefore(thumb, list.firstChild);
    list.classList.add("has-thumb");

    var moveThumb = function (target, instant) {
      if (!target) return;
      if (instant) thumb.style.transition = "none";
      thumb.style.width = target.offsetWidth + "px";
      thumb.style.transform = "translateX(" + target.offsetLeft + "px)";
      if (instant) {
        void thumb.offsetWidth;
        thumb.style.transition = "";
      }
    };

    var syncActive = function (instant) {
      var active = list.querySelector(".inspector-tab.active") || tabs[0];
      moveThumb(active, instant);
    };

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        moveThumb(tab, false);
      });
    });

    syncActive(true);
    window.addEventListener("resize", function () {
      syncActive(true);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        syncActive(true);
      });
    }
  });
})();
