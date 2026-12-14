/* ==========================================================================
   RETRO 90s / PC-98 BACKGROUND TILE RANDOMIZER & PORTAL UTILITIES
   ========================================================================== */
(function () {
  var TILE_POOL = [
    { file: "assets/tile_bg.gif", bg: "#000c24", label: "Deep Night CRT", size: "auto" },
    { file: "assets/tile_dither.gif", bg: "#081020", label: "8-Bit Dithered Matrix", size: "auto" },
    { file: "assets/tile_nscripter.gif", bg: "#141e22", label: "NScripter Scanlines", size: "auto" },
    { file: "assets/tile_nibble.png", bg: "#181a1c", label: "CP866 Nibble Chart", size: "192px 192px" },
    { file: "assets/background.gif", bg: "#140436", label: "Violet Static Tile", size: "auto" },
    { file: "assets/greenpap29.png", bg: "#0c1f14", label: "Green Paper Tile", size: "auto" },
    { file: "assets/illus150.png", bg: "#101420", label: "Illustration Tile 150x97", size: "150px 97px" }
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

    // Webring 'Random' link handler (preserves existing behavior if not already bound)
    var randomLink = document.getElementById("webring-random");
    if (randomLink) {
      randomLink.addEventListener("click", function (e) {
        e.preventDefault();
        var posts = document.querySelectorAll(".post-entry");
        if (posts.length > 0) {
          var target = posts[Math.floor(Math.random() * posts.length)];
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  });
})();