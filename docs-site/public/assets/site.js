// Ioruba docs: theme toggle, mobile navigation, code copy, table-of-contents
// tracking and the search dialog. No dependencies.
(() => {
  const body = document.body;
  const root = body.dataset.root || "./";
  const storage = {
    get(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch { /* private mode */ }
    },
  };

  // Theme
  document.querySelector(".theme-toggle")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    storage.set("ioruba-theme", next);
  });

  // Mobile navigation drawer
  const toggle = document.querySelector(".nav-toggle");
  const setNav = (open) => {
    body.classList.toggle("nav-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
  };
  toggle?.addEventListener("click", () => setNav(!body.classList.contains("nav-open")));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && body.classList.contains("nav-open")) setNav(false);
  });
  document.querySelector(".sidebar")?.addEventListener("click", (event) => {
    if (event.target.closest("a")) setNav(false);
  });
  document.querySelector(".sidebar [aria-current='page']")?.scrollIntoView({ block: "center" });

  // Copy buttons on code blocks
  for (const block of document.querySelectorAll(".code-block")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-button";
    button.textContent = body.dataset.copy || "Copy";
    button.addEventListener("click", async () => {
      const text = block.querySelector("code")?.innerText ?? "";
      try {
        await navigator.clipboard.writeText(text.replace(/\n$/, ""));
        button.textContent = body.dataset.copied || "Copied";
        button.classList.add("is-done");
        setTimeout(() => {
          button.textContent = body.dataset.copy || "Copy";
          button.classList.remove("is-done");
        }, 1600);
      } catch { /* clipboard blocked */ }
    });
    block.append(button);
  }

  // Highlight the section being read in the table of contents
  const tocLinks = [...document.querySelectorAll(".toc a")];
  if (tocLinks.length && "IntersectionObserver" in window) {
    const byId = new Map(tocLinks.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const first = [...byId.keys()].find((id) => visible.has(id));
        if (!first) return;
        for (const link of tocLinks) link.classList.toggle("is-active", link === byId.get(first));
      },
      { rootMargin: "-70px 0px -65% 0px" },
    );
    for (const id of byId.keys()) {
      const heading = document.getElementById(id);
      if (heading) observer.observe(heading);
    }
  }

  // Search
  const dialog = document.querySelector(".search-dialog");
  const input = dialog?.querySelector("input");
  const results = dialog?.querySelector(".search-results");
  let index = null;
  let selected = -1;

  const normalise = (value) => value.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const escape = (value) => value.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  async function loadIndex() {
    if (index) return index;
    const response = await fetch(`${root}search-index.json`);
    const pages = await response.json();
    index = pages.map((page) => ({
      ...page,
      nt: normalise(page.t),
      nh: page.h.map(([id, text]) => [id, text, normalise(text)]),
      nx: normalise(page.x || ""),
    }));
    return index;
  }

  function score(page, terms) {
    let total = 0;
    let anchor = null;
    for (const term of terms) {
      let best = 0;
      if (page.nt.includes(term)) best = page.nt.startsWith(term) ? 12 : 9;
      for (const [id, text, norm] of page.nh) {
        if (norm.includes(term) && best < 6) {
          best = 6;
          anchor = anchor ?? [id, text];
        }
      }
      if (!best && page.nx.includes(term)) best = 2;
      if (!best) return null;
      total += best;
    }
    if (page.l === body.dataset.lang) total += 3;
    if (page.u.startsWith("maintenance/") || page.u.startsWith("plans/")) total -= 4;
    return { page, total, anchor };
  }

  function render(query) {
    const terms = normalise(query).split(/\s+/).filter((t) => t.length > 1);
    selected = -1;
    if (!terms.length) {
      results.innerHTML = `<li class="search-note">${escape(body.dataset.searchHint || "")}</li>`;
      return;
    }
    const hits = index.map((page) => score(page, terms)).filter(Boolean).sort((a, b) => b.total - a.total).slice(0, 12);
    if (!hits.length) {
      results.innerHTML = `<li class="search-note">${escape(body.dataset.searchEmpty || "")}: “${escape(query)}”</li>`;
      return;
    }
    results.innerHTML = hits
      .map(({ page, anchor }) => {
        const href = `${root}${page.u}${anchor ? `#${anchor[0]}` : ""}`;
        const sub = anchor ? anchor[1] : page.x;
        return `<li><a href="${escape(href)}" role="option"><span class="search-lang">${page.l === "pt-BR" ? "PT-BR" : "EN"}</span><strong>${escape(page.t)}</strong>${sub ? `<small>${escape(sub)}</small>` : ""}</a></li>`;
      })
      .join("");
  }

  function move(step) {
    const links = [...results.querySelectorAll("a")];
    if (!links.length) return;
    selected = (selected + step + links.length) % links.length;
    links.forEach((link, i) => link.setAttribute("aria-selected", String(i === selected)));
    links[selected].scrollIntoView({ block: "nearest" });
  }

  async function openSearch() {
    if (!dialog) return;
    dialog.showModal();
    input.select();
    try {
      await loadIndex();
      render(input.value);
    } catch {
      results.innerHTML = "";
    }
  }

  document.querySelector(".search-trigger")?.addEventListener("click", openSearch);
  document.addEventListener("keydown", (event) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "") || document.activeElement?.isContentEditable;
    if ((event.key === "/" && !typing) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) {
      event.preventDefault();
      openSearch();
    }
  });
  input?.addEventListener("input", () => index && render(input.value));
  input?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") { event.preventDefault(); move(1); }
    if (event.key === "ArrowUp") { event.preventDefault(); move(-1); }
    if (event.key === "Enter") {
      event.preventDefault();
      const target = results.querySelectorAll("a")[Math.max(selected, 0)];
      if (target) location.href = target.href;
    }
  });
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
