/* ============================================================
   Entrepierres au cœur — galerie photos (albums + lightbox)
   Données : js/photos-data.js (constante ALBUMS)
   ============================================================ */

(function () {
  "use strict";

  if (typeof ALBUMS === "undefined") return;

  const navEl = document.getElementById("album-nav");
  const albumsEl = document.getElementById("albums");
  if (!navEl || !albumsEl) return;

  /* ---------- État de la lightbox ---------- */
  let currentAlbum = null;   // tableau de photos
  let currentIndex = 0;

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCaption = document.getElementById("lb-caption");

  function openLightbox(album, index) {
    currentAlbum = album.photos;
    currentIndex = index;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function updateLightbox() {
    if (!currentAlbum) return;
    const photo = currentAlbum[currentIndex];
    lbImg.src = "photos/full/" + photo.file;
    lbImg.alt = photo.caption;
    lbCaption.textContent = photo.caption + "  —  " + (currentIndex + 1) + " / " + currentAlbum.length;
    preloader();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lbImg.src = "";
    currentAlbum = null;
    document.body.style.overflow = "";
  }

  function step(delta) {
    if (!currentAlbum) return;
    currentIndex = (currentIndex + delta + currentAlbum.length) % currentAlbum.length;
    updateLightbox();
  }

  /* Préchargement de la photo suivante/précédente */
  function preloader() {
    if (!currentAlbum) return;
    [1, -1].forEach(function (d) {
      const p = currentAlbum[(currentIndex + d + currentAlbum.length) % currentAlbum.length];
      if (p) { const img = new Image(); img.src = "photos/full/" + p.file; }
    });
  }

  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", function () { step(-1); });
  document.getElementById("lb-next").addEventListener("click", function () { step(1); });
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });

  /* ---------- Construction des albums ---------- */
  ALBUMS.forEach(function (album) {
    /* pastille de navigation */
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.textContent = album.title + " (" + album.photos.length + ")";
    chip.addEventListener("click", function () {
      document.getElementById("album-" + album.id).scrollIntoView({ behavior: "smooth", block: "start" });
    });
    navEl.appendChild(chip);

    /* section de l'album */
    const section = document.createElement("section");
    section.className = "album-section";
    section.id = "album-" + album.id;

    const head = document.createElement("div");
    head.className = "album-head";
    const h2 = document.createElement("h2");
    h2.textContent = album.title;
    const count = document.createElement("span");
    count.className = "album-count";
    count.textContent = album.photos.length + " photo" + (album.photos.length > 1 ? "s" : "");
    head.appendChild(h2);
    head.appendChild(count);
    section.appendChild(head);

    const intro = document.createElement("p");
    intro.className = "album-intro";
    intro.textContent = album.intro;
    section.appendChild(intro);

    const grid = document.createElement("div");
    grid.className = "photo-grid";
    album.photos.forEach(function (photo, index) {
      const figure = document.createElement("figure");
      figure.className = "photo-thumb";
      const img = document.createElement("img");
      img.src = "photos/thumbs/" + photo.file;
      img.alt = photo.caption;
      img.loading = "lazy";
      const cap = document.createElement("figcaption");
      cap.textContent = photo.caption;
      figure.appendChild(img);
      figure.appendChild(cap);
      figure.addEventListener("click", function () { openLightbox(album, index); });
      grid.appendChild(figure);
    });
    section.appendChild(grid);
    albumsEl.appendChild(section);
  });

  /* ---------- Ancre #album-id dans l'URL ---------- */
  if (location.hash.startsWith("#album-")) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) setTimeout(function () { target.scrollIntoView(); }, 50);
  }
})();