(function () {
  "use strict";

  /* ---------- mobile menu toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close the mobile menu once a link inside it is used.
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- active nav link while scrolling ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('.nav-links a, .mobile-menu a'));

  function setActive(id) {
    navAnchors.forEach(function (a) {
      var match = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", match);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ----------------------------------------------------------------
     YouTube video embeds.

     Each work card has a ".video-embed" block with a data-youtube-id
     attribute, e.g.:

       <div class="video-embed" data-youtube-id="dQw4w9WgXcQ">

     Fill in the 11-character video ID from the YouTube URL
     (https://www.youtube.com/watch?v=VIDEO_ID) and the placeholder
     below is swapped for a real, responsive embed automatically.
     Leave it empty to keep showing the "video coming soon" placeholder.
  ---------------------------------------------------------------- */
  document.querySelectorAll(".video-embed").forEach(function (el) {
    var id = (el.getAttribute("data-youtube-id") || "").trim();
    if (!id) return;

    var wrap = document.createElement("div");
    wrap.className = "video-frame-wrap";

    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube.com/embed/" + encodeURIComponent(id);
    iframe.title = "YouTube video player";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;

    wrap.appendChild(iframe);
    el.innerHTML = "";
    el.appendChild(wrap);
  });
})();
