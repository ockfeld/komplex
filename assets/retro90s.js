/* ==========================================================================
   RETRO 90s / PC-98 BACKGROUND TILE RANDOMIZER & PORTAL UTILITIES
   ========================================================================== */
(function () {
  var TILE_POOL = [
    { file: "assets/tile_dither.gif", bg: "#081020", label: "8-Bit Dithered Matrix", size: "auto" },
    { file: "assets/tile_nscripter.gif", bg: "#141e22", label: "NScripter Scanlines", size: "auto" },
    { file: "assets/background.gif", bg: "#140436", label: "Violet Static Tile", size: "auto" },
    { file: "assets/paper29.png", bg: "#0c1f14", label: "Paper 29 Tile", size: "auto" }
  ];

  function applyRandomTile(excludeFile) {
    var candidates = TILE_POOL;
    if (excludeFile && TILE_POOL.length > 1) {
      candidates = TILE_POOL.filter(function (t) {
        return t.file !== excludeFile;
      });
    }
    var choice = candidates[Math.floor(Math.random() * candidates.length)];
    document.body.style.backgroundColor = choice.bg;
    document.body.style.backgroundImage = 'url("' + choice.file + '")';
    document.body.style.backgroundRepeat = "repeat";
    document.body.style.backgroundPosition = "top left";
    document.body.style.backgroundSize = choice.size || "auto";
    document.body.style.backgroundAttachment = "scroll";
    document.body.setAttribute("data-active-tile", choice.file);
    return choice;
  }

  document.addEventListener("DOMContentLoaded", function () {
    // Randomize background tile on every page load
    applyRandomTile(null);

    // Optional: clicking the SYSTEM_INFO.EXE '?' button cycles to a different tile
    var sysBtns = document.querySelectorAll(".win95-btn");
    for (var i = 0; i < sysBtns.length; i++) {
      if (sysBtns[i].textContent.trim() === "?") {
        sysBtns[i].style.cursor = "pointer";
        sysBtns[i].title = "Randomize Background Tile";
        sysBtns[i].addEventListener("click", function () {
          var current = document.body.getAttribute("data-active-tile");
          applyRandomTile(current);
        });
      }
    }

    // Webring Prev / Random / Next handler
    var posts = Array.prototype.slice.call(document.querySelectorAll(".post-entry"));
    var prevLink = document.getElementById("webring-prev");
    var randomLink = document.getElementById("webring-random");
    var nextLink = document.getElementById("webring-next");
    var currentPostIndex = 0;

    function goToPost(index) {
      if (posts.length === 0) return;
      currentPostIndex = (index + posts.length) % posts.length;
      var target = posts[currentPostIndex];
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (target.id && history.replaceState) {
        history.replaceState(null, "", "#" + target.id);
      }
    }

    var dirLinks = document.querySelectorAll('.directory-list a[href^="#post-"]');
    for (var j = 0; j < dirLinks.length; j++) {
      dirLinks[j].addEventListener("click", function () {
        var targetId = this.getAttribute("href").slice(1);
        var idx = posts.findIndex(function (p) { return p.id === targetId; });
        if (idx !== -1) currentPostIndex = idx;
      });
    }

    if ("IntersectionObserver" in window && posts.length > 0) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var idx = posts.indexOf(entry.target);
              if (idx !== -1) currentPostIndex = idx;
            }
          });
        },
        { rootMargin: "-20% 0px -60% 0px" }
      );
      posts.forEach(function (p) { observer.observe(p); });
    }

    if (prevLink) {
      prevLink.addEventListener("click", function (e) {
        e.preventDefault();
        goToPost(currentPostIndex - 1);
      });
    }

    if (nextLink) {
      nextLink.addEventListener("click", function (e) {
        e.preventDefault();
        goToPost(currentPostIndex + 1);
      });
    }

    if (randomLink) {
      randomLink.addEventListener("click", function (e) {
        e.preventDefault();
        if (posts.length <= 1) return;
        var randIdx = currentPostIndex;
        while (randIdx === currentPostIndex) {
          randIdx = Math.floor(Math.random() * posts.length);
        }
        goToPost(randIdx);
      });
    }

    // Number keys 1–9 jump directly to the corresponding entry
    document.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      var target = e.target;
      var tag = target && target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (target && target.isContentEditable)) {
        return;
      }

      if (/^[1-9]$/.test(e.key)) {
        var entryIndex = parseInt(e.key, 10) - 1;
        if (entryIndex >= 0 && entryIndex < posts.length) {
          e.preventDefault();
          goToPost(entryIndex);
        }
      }
    });
  });
})();
