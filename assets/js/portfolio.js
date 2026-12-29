(() => {
  const $ = (s) => document.querySelector(s);
  const all = (s) => Array.from(document.querySelectorAll(s));
  const posts = all("#index > div");
  const tags = new Map();
  for (const tag of all("#index i")) {
    const id = tag.dataset.id;
    if (!tags.has(id)) tags.set(id, { id, label: tag.textContent, count: 0 });
    tags.get(id).count++;
  }
  for (const tag of [...tags.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, 9)) {
    const a = document.createElement("a");
    a.href = $(".profile nav a:last-child").getAttribute("href") + "#" + tag.id;
    a.textContent = tag.label;
    a.title = tag.count + " projects";
    $("#popular")?.append(a);
  }

  const input = $(".search input"),
    results = $("#results");
  function highlight(el, value, term) {
    const i = value.toLowerCase().indexOf(term);
    if (i < 0) {
      el.textContent = value;
      return;
    }
    const hit = document.createElement("mark");
    hit.textContent = value.slice(i, i + term.length);
    el.append(value.slice(0, i), hit, value.slice(i + term.length));
  }
  function search() {
    const q = input.value.trim().toLowerCase();
    results.replaceChildren();
    results.hidden = !q;
    if (!q) return;
    for (const post of posts) {
      const { title, url } = post.dataset;
      const body = Array.from(post.children, (n) => n.textContent)
        .join(" ")
        .replace(/{[%{].*?[%}]}/g, "")
        .replace(/\s+/g, " ")
        .trim();
      const index = body.toLowerCase().indexOf(q);
      if (index < 0 && !title.toLowerCase().includes(q)) continue;
      const a = document.createElement("a");
      a.href = url;
      highlight(a, title, q);
      const desc = document.createElement("span");
      const start = Math.max(0, index - 36);
      highlight(
        desc,
        (start ? "…" : "") +
          body.slice(start, start + Math.max(100, q.length + 50)) +
          "…",
        q,
      );
      a.append(desc);
      results.append(a);
    }
    if (!results.childElementCount)
      results.textContent = "No matches. Try another project or tag.";
  }
  input.addEventListener("input", search);
  input.addEventListener("focus", search);
  document.addEventListener("keydown", (e) => {
    if ($("dialog").open) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      input.focus();
      input.select();
    }
    if (e.key === "Escape") {
      input.value = "";
      search();
      input.blur();
    }
    if (e.target === input && ["Enter", "ArrowDown"].includes(e.key)) {
      const first = results.querySelector("a");
      if (first) {
        e.preventDefault();
        e.key === "Enter" ? first.click() : first.focus();
      }
    }
  });
  for (const event of ["click", "focusin"])
    document.addEventListener(event, (e) => {
      if (!e.target.closest(".search")) results.hidden = true;
    });

  const filters = $(".filters");
  if (filters) {
    const cards = all(".card[data-discipline]");
    const {discipline, tool} = filters.elements;
    function updateProjects() {
      let count = 0;
      for (const card of cards) {
        const data = card.dataset;
        card.hidden = (discipline.value && data.discipline !== discipline.value) ||
          (tool.value && !data.tools.split("|").includes(tool.value));
        if (!card.hidden) count++;
      }
      filters.querySelector("output").textContent = count
        ? count + " of " + cards.length + " projects"
        : "No projects match both filters. Try changing one or reset the filters.";
    }
    filters.hidden = false;
    filters.addEventListener("change", updateProjects);
    filters.addEventListener("reset", () => requestAnimationFrame(updateProjects));
    window.addEventListener("pageshow", updateProjects);
    updateProjects();
  }

  const toc = $("#toc");
  const headings = toc ? all(".wrap-content h2,.wrap-content h3") : [];
  if (headings.length) {
    toc.hidden = false;
    $("#discover").hidden = true;
  }
  const links = headings.map((heading, i) => {
    if (!heading.id) heading.id = "section-" + i;
    const a = document.createElement("a");
    a.href = "#" + heading.id;
    a.textContent = heading.textContent;
    if (heading.tagName === "H3") a.style.paddingLeft = "14px";
    toc.append(a);
    return a;
  });
  function scrollState() {
    $("#up").hidden = scrollY < 400;
    if (!links.length) return;
    const active = Math.max(
      0,
      headings.findLastIndex(
        (h) => h.getBoundingClientRect().top < $(".bar").offsetHeight + 55,
      ),
    );
    links.forEach((a, i) => {
      if (i === active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", scrollState, { passive: true });
  scrollState();
  $("#up").onclick = () => window.scrollTo(0, 0);

  const modal = $("dialog");
  modal.onclick = () => modal.close();
  for (const img of all(".article-page img:not(.emoji)")) {
    if (img.closest("a")) continue;
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Enlarge " + (img.alt || "figure"));
    img.onclick = () => {
      const target = modal.querySelector("img");
      target.src = img.src;
      target.alt = img.alt;
      modal.showModal();
    };
    img.onkeydown = (e) => {
      if (["Enter", " "].includes(e.key)) {
        e.preventDefault();
        img.click();
      }
    };
  }
})();
