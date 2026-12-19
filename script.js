/* ===================================================================
   script.js — TNE CET138 portfolio
   Covers: DOM manipulation, events incl. delegation, IntersectionObserver,
   closures, localStorage, array methods, requestAnimationFrame motion.
   =================================================================== */

/* ---------- 1. Custom cursor (skipped automatically on touch via CSS) ---------- */
(function cursor() {
  const dot = document.getElementById("cursor-dot");
  if (!dot || window.matchMedia("(pointer: coarse)").matches) return;

  let x = 0, y = 0, cx = 0, cy = 0;
  window.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });

  (function loop() {
    cx += (x - cx) * 0.25;
    cy += (y - cy) * 0.25;
    dot.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll("a, button, summary, label.mono, input[type='checkbox']").forEach((el) => {
    el.addEventListener("mouseenter", () => dot.classList.add("is-active"));
    el.addEventListener("mouseleave", () => dot.classList.remove("is-active"));
  });
})();

/* ---------- 2. Scroll progress bar + ridge-rail altimeter + nav scroll-spy ---------- */
(function scrollRig() {
  const progress = document.getElementById("progress-bar");
  const marker = document.getElementById("ridge-marker");
  const altEl = document.getElementById("ridge-alt");
  const navLinks = document.querySelectorAll(".topnav nav a");
  const sections = document.querySelectorAll("section.camp");

  const CAMPS = [
    { id: "overview", label: "Lukla \u00b7 trailhead", alt: 2860 },
    { id: "basecamp", label: "Base Camp", alt: 5364 },
    { id: "campii", label: "Camp II", alt: 6400 },
    { id: "campiii", label: "Camp III", alt: 7200 },
    { id: "campiv", label: "Camp IV", alt: 7950 },
  ];
  const MIN_ALT = 2860, MAX_ALT = 8849;

  let activeId = "overview";
  const setActive = (id) => {
    activeId = id;
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
  };

  const spy = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      if (!visible.length) return;
      // if several camps straddle the trigger band at once, trust the one most centred in it
      visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      setActive(visible[0].target.id);
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
  );
  sections.forEach((s) => spy.observe(s));

  function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const frac = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0;

    if (progress) progress.style.width = `${frac * 100}%`;

    if (marker) marker.style.top = `${frac * 100}%`;
    if (altEl) {
      const altitude = Math.round(MIN_ALT + frac * (MAX_ALT - MIN_ALT));
      const camp = CAMPS.find((c) => c.id === activeId);
      altEl.textContent = `${altitude.toLocaleString()}m \u2014 ${camp ? camp.label : ""}`;
    }
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => { onScroll(); ticking = false; });
      ticking = true;
    }
  });
  onScroll();
})();

/* ---------- 3. Reveal-on-scroll for section headers + the CSS ridge line ---------- */
(function reveal() {
  const targets = document.querySelectorAll(".camp-head, .ridge-draw");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  targets.forEach((t) => io.observe(t));
})();

/* ---------- 4. Magnetic primary buttons ---------- */
(function magnetic() {
  document.querySelectorAll(".magnetic").forEach((wrap) => {
    const btn = wrap.querySelector(".btn");
    if (!btn) return;
    wrap.addEventListener("mousemove", (e) => {
      const r = wrap.getBoundingClientRect();
      const relX = e.clientX - r.left - r.width / 2;
      const relY = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${relX * 0.25}px, ${relY * 0.4}px)`;
    });
    wrap.addEventListener("mouseleave", () => { btn.style.transform = "translate(0,0)"; });
  });
})();

/* ---------- 5. Summit Checklist (localStorage task tracker) ---------- */
(function summitChecklist() {
  const STORAGE_KEY = "cet138-summit-checklist";
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const list = document.getElementById("task-list");
  const filterBar = document.getElementById("task-filters");
  const countEl = document.getElementById("task-count");
  const clearBtn = document.getElementById("clear-done");
  if (!form) return;

  let tasks = loadTasks();
  let activeFilter = "all";

  function loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : seedTasks();
    } catch (err) {
      console.warn("Could not read saved checklist, starting fresh.", err);
      return seedTasks();
    }
  }

  function seedTasks() {
    return [
      { id: crypto.randomUUID(), label: "Pack the HTML section", done: true },
      { id: crypto.randomUUID(), label: "Style Camp II with CSS", done: true },
      { id: crypto.randomUUID(), label: "Zip the portfolio for submission", done: false },
    ];
  }

  function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }

  function visibleTasks() {
    if (activeFilter === "active") return tasks.filter((t) => !t.done);
    if (activeFilter === "completed") return tasks.filter((t) => t.done);
    return tasks;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function render() {
    const items = visibleTasks();
    list.innerHTML = items.length
      ? items.map((t) => `
        <li class="${t.done ? "done" : ""}" data-id="${t.id}">
          <input type="checkbox" ${t.done ? "checked" : ""} aria-label="Mark '${t.label}' complete" />
          <span class="label">${escapeHtml(t.label)}</span>
          <button type="button" aria-label="Delete '${t.label}'">&times;</button>
        </li>`).join("")
      : `<li style="list-style:none;color:var(--text-dim);">Nothing queued — add a step above.</li>`;

    const remaining = tasks.filter((t) => !t.done).length;
    countEl.textContent = `${remaining} step${remaining === 1 ? "" : "s"} to the summit`;
    filterBar.querySelectorAll("button").forEach((btn) => btn.classList.toggle("active", btn.dataset.filter === activeFilter));
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const label = input.value.trim();
    if (!label) return;
    tasks.push({ id: crypto.randomUUID(), label, done: false });
    input.value = "";
    saveTasks();
    render();
  });

  list.addEventListener("click", (event) => {
    const row = event.target.closest("li[data-id]");
    if (!row || !event.target.matches("button")) return;
    tasks = tasks.filter((t) => t.id !== row.dataset.id);
    saveTasks();
    render();
  });

  list.addEventListener("change", (event) => {
    if (!event.target.matches('input[type="checkbox"]')) return;
    const row = event.target.closest("li[data-id]");
    tasks = tasks.map((t) => (t.id === row.dataset.id ? { ...t, done: event.target.checked } : t));
    saveTasks();
    render();
  });

  filterBar.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-filter]");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    render();
  });

  clearBtn.addEventListener("click", () => {
    tasks = tasks.filter((t) => !t.done);
    saveTasks();
    render();
  });

  render();
})();
