/* ============================================================
   Entrepierres au cœur — interactions du site
   - Catalogue des archives (filtres par nature + recherche)
   - Menu mobile
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Catalogue des archives ---------- */
  const grid = document.getElementById("archive-grid");
  if (grid && typeof ARCHIVES !== "undefined") {
    const emptyState = document.getElementById("empty-state");
    const counter = document.getElementById("results-count");
    const searchInput = document.getElementById("search");
    let activeFilter = "all";

    const CAT_LABELS = {
      photo: "Vieilles photos",
      bulletin: "Bulletin communal",
      pv: "Procès-verbal",
      presse: "Coupure de presse"
    };

    function matches(item, query) {
      if (!query) return true;
      const haystack = (item.title + " " + item.date + " " + item.desc + " " + (item.tags || "")).toLowerCase();
      return query.toLowerCase().split(/\s+/).every(function (word) {
        return haystack.includes(word);
      });
    }

    function render() {
      const query = searchInput ? searchInput.value.trim() : "";
      const items = ARCHIVES.filter(function (item) {
        return (activeFilter === "all" || item.cat === activeFilter) && matches(item, query);
      });

      grid.innerHTML = "";
      items.forEach(function (item) {
        grid.appendChild(buildCard(item));
      });

      if (emptyState) emptyState.hidden = items.length > 0;
      if (counter) {
        counter.textContent = items.length === 1
          ? "1 document"
          : items.length + " documents";
      }
    }

    function buildCard(item) {
      const card = document.createElement("article");
      card.className = "archive-card";
      card.dataset.cat = item.cat;

      const pending = item.status === "à numériser";

      const head = document.createElement("div");
      head.className = "archive-card-head";

      const badge = document.createElement("span");
      badge.className = "badge badge-" + item.cat;
      badge.textContent = CAT_LABELS[item.cat] || item.cat;
      head.appendChild(badge);

      const date = document.createElement("span");
      date.className = "archive-date";
      date.textContent = item.date;
      head.appendChild(date);

      const title = document.createElement("h3");
      title.textContent = item.title;

      const desc = document.createElement("p");
      desc.textContent = item.desc;

      card.appendChild(head);
      card.appendChild(title);
      card.appendChild(desc);

      const foot = document.createElement("div");
      foot.className = "archive-card-foot";

      if (item.link) {
        const a = document.createElement("a");
        a.href = item.link;
        if (item.link.endsWith(".pdf")) {
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = "Ouvrir le PDF";
        } else {
          a.target = "_blank";
          a.rel = "noopener";
          a.textContent = "Consulter la source ↗";
        }
        foot.appendChild(a);
      }

      const status = document.createElement("span");
      status.className = "status " + (pending ? "status-pending" : "status-ok");
      status.textContent = pending ? "⏳ À numériser — contribuez !" : "✓ Disponible";
      foot.appendChild(status);

      card.appendChild(foot);
      return card;
    }

    /* Filtres par chips */
    document.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        activeFilter = chip.dataset.filter;
        render();
      });
    });

    /* Recherche */
    if (searchInput) {
      searchInput.addEventListener("input", render);
    }

    render();
  }

  /* ---------- Menu mobile : ouvrir/fermer ---------- */
  const navToggle = document.querySelector(".nav-toggle");
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      document.body.classList.toggle("nav-open");
    });
  }

  /* ---------- Menu mobile : fermer au clic sur un lien ---------- */
  document.querySelectorAll(".site-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      document.body.classList.remove("nav-open");
    });
  });
})();