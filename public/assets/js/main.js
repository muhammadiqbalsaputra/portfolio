const portfolio = [
  {
    id: 1,
    title: "Sistem Aplikasi BANGSIS",
    category: "Web Developer Internship",
    image: "assets/images/project-1.svg",
    description: "Mengembangkan dan memelihara aplikasi web menggunakan PHP untuk meningkatkan performa dan efisiensi sistem. Membantu personel TNI dalam pembuatan aplikasi, serta merancang dan mengelola struktur database MySQL untuk mendukung aplikasi berbasis web.",
    tags: ["PHP", "MySQL", "Web Application"]
  },
  {
    id: 2,
    title: "IT Support PT Bumi Daya Plaza",
    category: "IT Support",
    image: "assets/images/project-4.svg",
    description: "Membangun dan memelihara aplikasi web menggunakan Laravel dengan dukungan UI/UX dasar. Berkolaborasi dengan tim untuk mendesain dan mengimplementasikan fitur baru sesuai kebutuhan klien, serta membuat laporan progres website menggunakan PHP, HTML, CSS, dan MySQL.",
    tags: ["Laravel", "MySQL", "IT Support"]
  }
];

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function renderPortfolio(filter = "All") {
  const grid = $("#portfolio-grid");
  const items = filter === "All" ? portfolio : portfolio.filter(p => p.category === filter);
  grid.innerHTML = items.map(p => `
    <article class="portfolio-card" data-reveal>
      <div class="portfolio-media">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <div class="portfolio-overlay">
          <button class="btn-primary view-project" data-id="${p.id}">View project ↗</button>
        </div>
      </div>
      <div class="p-5">
        <div class="mb-2 flex items-center justify-between gap-3">
          <span class="text-xs font-bold uppercase tracking-wider text-indigo-500">${p.category}</span>
          <span class="text-slate-400">0${p.id}</span>
        </div>
        <h3 class="font-display text-xl font-extrabold">${p.title}</h3>
        <p class="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">${p.description}</p>
      </div>
    </article>
  `).join("");
  observeReveals();
  $$(".view-project").forEach(btn => btn.addEventListener("click", () => openModal(Number(btn.dataset.id))));
}

function renderFilters() {
  const categories = ["All", ...new Set(portfolio.map(p => p.category))];
  $("#filters").innerHTML = categories.map((c, i) => `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${c}">${c}</button>`).join("");
  $$(".filter-btn").forEach(btn => btn.addEventListener("click", () => {
    $$(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderPortfolio(btn.dataset.filter);
  }));
}


function openModal(id) {
  const p = portfolio.find(item => item.id === id);
  if (!p) return;
  $("#modal-image").src = p.image;
  $("#modal-image").alt = p.title;
  $("#modal-category").textContent = p.category;
  $("#modal-title").textContent = p.title;
  $("#modal-description").textContent = p.description;
  $("#modal-tags").innerHTML = p.tags.map(tag => `<span class="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">${tag}</span>`).join("");
  $("#project-modal").classList.remove("hidden");
  $("#project-modal").classList.add("flex");
  document.body.classList.add("modal-open");
}
function closeModal() {
  $("#project-modal").classList.add("hidden");
  $("#project-modal").classList.remove("flex");
  document.body.classList.remove("modal-open");
}

function initTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)) document.documentElement.classList.add("dark");
  $("#theme-toggle").addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", document.documentElement.classList.contains("dark") ? "dark" : "light");
  });
}

function initMobileMenu() {
  const button = $("#mobile-menu-button"), menu = $("#mobile-menu");
  button.addEventListener("click", () => {
    const open = !menu.classList.contains("hidden");
    menu.classList.toggle("hidden");
    button.setAttribute("aria-expanded", String(!open));
  });
  $$(".mobile-link").forEach(link => link.addEventListener("click", () => menu.classList.add("hidden")));
}

function initHeader() {
  const header = $("#site-header");
  const update = () => {
    const scrolled = window.scrollY > 20;
    header.classList.toggle("bg-white/80", scrolled);
    header.classList.toggle("dark:bg-slate-950/80", scrolled);
    header.classList.toggle("border-slate-200/70", scrolled);
    header.classList.toggle("dark:border-slate-800", scrolled);
    header.classList.toggle("backdrop-blur-xl", scrolled);
  };
  window.addEventListener("scroll", update, { passive: true }); update();
}

let revealObserver;
function observeReveals() {
  if (!revealObserver) return;
  $$("#portfolio-grid [data-reveal]").forEach(el => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });
}
function initReveal() {
  revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${entry.target.dataset.delay || 0}ms`;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  }), { threshold: .12 });
  $$("[data-reveal]").forEach(el => { el.classList.add("reveal"); revealObserver.observe(el); });
}

function initParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const elements = $$("[data-parallax]");
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    elements.forEach(el => {
      const speed = Number(el.dataset.parallax || 0.1);
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    });
  }, { passive: true });
}

function initForm() {
  const form = $("#contact-form"), status = $("#form-status");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const fields = ["name", "email", "subject", "message"];
    let valid = true;
    fields.forEach(name => {
      const input = form.elements[name], error = input.parentElement.querySelector(".error");
      error.textContent = "";
      if (!input.value.trim()) { error.textContent = "Field ini wajib diisi."; valid = false; }
      else if (name === "email" && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(input.value)) { error.textContent = "Masukkan email yang valid."; valid = false; }
      else if (input.minLength > 0 && input.value.trim().length < input.minLength) { error.textContent = `Minimal ${input.minLength} karakter.`; valid = false; }
    });
    status.classList.remove("hidden", "bg-emerald-50", "text-emerald-700", "bg-red-50", "text-red-700");
    if (!valid) {
      status.textContent = "Periksa kembali field yang ditandai.";
      status.classList.add("bg-red-50", "text-red-700", "dark:bg-red-950/40", "dark:text-red-300");
      return;
    }
    status.textContent = "Pesan siap dikirim. Hubungkan form ini ke backend/Formspree/Netlify Forms untuk menerima submission.";
    status.classList.add("bg-emerald-50", "text-emerald-700", "dark:bg-emerald-950/40", "dark:text-emerald-300");
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileMenu();
  initHeader();
  renderFilters();
  renderPortfolio();
  initReveal();
  initParallax();
  initForm();

  $("#close-modal").addEventListener("click", closeModal);
  $("#project-modal").addEventListener("click", e => { if (e.target.id === "project-modal") closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  $("#back-to-top").addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));
  $("#year").textContent = new Date().getFullYear();

  window.addEventListener("load", () => {
    setTimeout(() => {
      $("#loader").classList.add("opacity-0", "pointer-events-none");
    }, 350);
  });
});
