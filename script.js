// =====================================================
// DATA — inspired by @faisalprop (Faisal | Muscat properties)
// =====================================================
const LISTINGS = [
  {
    id: 1,
    category: "Villas",
    badge: "Freehold",
    name: "Luxury Villa in Al Mouj",
    location: "Al Mouj, Muscat",
    price: "OMR 420,000",
    desc: "Live the extraordinary — a waterfront freehold villa in Muscat's flagship marina community, minutes from the beach, golf course and marina promenade.",
    meta: ["4 Bed", "5 Bath", "420 m²"],
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    category: "Apartments",
    badge: "Investment",
    name: "Apartment in Muscat Hills",
    location: "Muscat Hills",
    price: "OMR 95,000",
    desc: "A secure investment destination with freehold ownership, strong long-term value, and resort-style amenities overlooking the golf course.",
    meta: ["2 Bed", "2 Bath", "140 m²"],
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    category: "Plot",
    badge: "Freehold Land",
    name: "Invest in Al Seefah",
    location: "Al Seefah, Muscat",
    price: "OMR 60,000",
    desc: "Beachfront and near-coastal freehold plots in one of Muscat's fastest-growing tourism zones — build your own villa or hold for appreciation.",
    meta: ["600 m² plot", "Freehold", "Sea-view"],
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 4,
    category: "SHC",
    badge: "New Release",
    name: "Sultan Haitham City Residence",
    location: "Sultan Haitham City (SHC)",
    price: "OMR 110,000",
    desc: "Get in early on Oman's newest planned city — modern residences with master-planned infrastructure, parks and schools moments from downtown Muscat.",
    meta: ["3 Bed", "3 Bath", "210 m²"],
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 5,
    category: "Villas",
    badge: "Freehold",
    name: "Townhouse, Al Mouj Waves",
    location: "Al Mouj, Muscat",
    price: "OMR 260,000",
    desc: "A contemporary townhouse steps from the marina walk — ideal for families and investors chasing strong short-let yields in Muscat's top address.",
    meta: ["3 Bed", "4 Bath", "290 m²"],
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 6,
    category: "Apartments",
    badge: "Ready",
    name: "Invest in Muscat — City Suites",
    location: "Central Muscat",
    price: "OMR 78,000",
    desc: "Why invest anywhere else? Ready-to-move city apartments with immediate rental income potential in the capital's commercial core.",
    meta: ["1 Bed", "1 Bath", "85 m²"],
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 7,
    category: "Plot",
    badge: "Commercial",
    name: "Commercial Plot Opportunity",
    location: "Muscat Governorate",
    price: "OMR 145,000",
    desc: "Investing in a commercial property? Here's the full picture — a prime road-facing plot suited for retail, offices or mixed-use development.",
    meta: ["900 m² plot", "Commercial", "Road-facing"],
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 8,
    category: "SHC",
    badge: "Escrow Protected",
    name: "SHC Off-Plan Villa",
    location: "Sultan Haitham City (SHC)",
    price: "From OMR 135,000",
    desc: "Off-plan freehold villa with payments fully protected via a regulated escrow account, released only against verified build milestones.",
    meta: ["4 Bed", "Off-plan", "Escrow"],
    img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80"
  }
];

// =====================================================
// RENDER LISTINGS
// =====================================================
const grid = document.getElementById("listingGrid");

function cardTemplate(item){
  return `
    <article class="listing-card reveal" data-category="${item.category}" data-id="${item.id}">
      <div class="listing-media">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        <span class="listing-badge">${item.badge}</span>
        <span class="listing-price">${item.price}</span>
      </div>
      <div class="listing-body">
        <p class="listing-loc">${item.location}</p>
        <h3 class="listing-name">${item.name}</h3>
        <p class="listing-desc">${item.desc}</p>
        <div class="listing-meta">
          ${item.meta.map(m => `<span>${m}</span>`).join("")}
        </div>
      </div>
    </article>
  `;
}

function renderListings(){
  grid.innerHTML = LISTINGS.map(cardTemplate).join("");
  attachCardEvents();
  observeReveal();
}
renderListings();

// =====================================================
// FILTERING
// =====================================================
const filterBtns = document.querySelectorAll(".filter-btn");

function applyFilter(value){
  filterBtns.forEach(b => b.classList.toggle("active", b.dataset.filter === value));
  document.querySelectorAll(".listing-card").forEach(card => {
    const match = value === "All" || card.dataset.category === value;
    card.hidden = !match;
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
});

// hero tag pills + footer area links also filter listings
document.querySelectorAll("[data-filter]").forEach(el => {
  if (el.classList.contains("filter-btn")) return;
  el.addEventListener("click", (e) => {
    const val = el.dataset.filter;
    if (!val) return;
    e.preventDefault();
    applyFilter(val);
    document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
  });
});

// =====================================================
// LIGHTBOX
// =====================================================
const lightbox = document.getElementById("lightbox");
const lightboxBody = document.getElementById("lightboxBody");
const lightboxClose = document.getElementById("lightboxClose");

function openLightbox(item){
  lightboxBody.innerHTML = `
    <img src="${item.img}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p>${item.desc}</p>
    <div class="lightbox-meta">
      <span>${item.location}</span>
      <span>${item.price}</span>
      ${item.meta.map(m => `<span>${m}</span>`).join("")}
    </div>
  `;
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLightbox(){
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}
function attachCardEvents(){
  document.querySelectorAll(".listing-card").forEach(card => {
    card.addEventListener("click", () => {
      const item = LISTINGS.find(l => l.id === Number(card.dataset.id));
      if (item) openLightbox(item);
    });
  });
}
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

// =====================================================
// HERO STAT CARD CYCLER
// =====================================================
const statLabel = document.querySelector(".stat-label");
const statValue = document.querySelector(".stat-value");
const statSub = document.querySelector(".stat-sub");
let statIndex = 0;
const statData = [
  { label: "Freehold Ownership", value: "100", suffix: "%", sub: "House Type — Luxury Villa, Al Mouj" },
  { label: "Investor Residency", value: "10", suffix: "yr", sub: "Available with qualifying property purchase" },
  { label: "Personal Income Tax", value: "0", suffix: "%", sub: "One of the most tax-friendly markets in the GCC" },
  { label: "Active Listings", value: String(LISTINGS.length), suffix: "+", sub: "Villas, apartments, plots &amp; SHC residences" }
];
function renderStat(){
  const s = statData[statIndex];
  statLabel.textContent = s.label;
  statValue.innerHTML = `${s.value}<span>${s.suffix}</span>`;
  statSub.innerHTML = s.sub;
}
document.getElementById("statNext").addEventListener("click", () => {
  statIndex = (statIndex + 1) % statData.length;
  renderStat();
});
document.getElementById("statPrev").addEventListener("click", () => {
  statIndex = (statIndex - 1 + statData.length) % statData.length;
  renderStat();
});

// =====================================================
// NAV: scroll state + mobile burger
// =====================================================
const navEl = document.getElementById("nav");
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navEl.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  });
});

// =====================================================
// BACK TO TOP
// =====================================================
document.getElementById("toTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// =====================================================
// REQUEST FORM (client-side validation + WhatsApp handoff)
// =====================================================
const form = document.getElementById("requestForm");
const formNote = document.getElementById("formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const data = Object.fromEntries(new FormData(form).entries());
  const summary =
    `New property request from ${data.name}%0A` +
    `Phone: ${data.phone}%0A` +
    `Email: ${data.email}%0A` +
    `Type: ${data.type || "-"}%0A` +
    `Budget: ${data.budget || "-"}%0A` +
    `Message: ${data.message || "-"}`;

  formNote.textContent = "Thanks — your request is ready to send. Opening WhatsApp…";

  // Hand off to WhatsApp with a prefilled message (no data leaves the browser silently)
  window.open(`https://wa.me/96800000000?text=${summary}`, "_blank", "noopener");
  form.reset();
});

// =====================================================
// STICKY LOCATION PANEL + HERO PARALLAX (Likova-style)
// =====================================================
const locSection = document.querySelector(".loc");
const locPanel = document.querySelector(".loc-panel");
const locImg = document.querySelector(".loc-pin img");
const heroImg = document.querySelector(".hero-media img");
const isNarrow = () => window.innerWidth <= 760;

function onScrollEffects(){
  // hero parallax
  if (heroImg) {
    const y = Math.min(window.scrollY * 0.28, 160);
    heroImg.style.transform = `scale(1.05) translateY(${y}px)`;
  }
  // sticky location reveal
  if (locSection && locPanel && !isNarrow()) {
    const rect = locSection.getBoundingClientRect();
    const total = locSection.offsetHeight - window.innerHeight;
    const progress = Math.min(Math.max(-rect.top / total, 0), 1);
    const translate = 78 - progress * 78; // 78% -> 0%
    locPanel.style.transform = `translateY(${translate}%)`;
    if (locImg) locImg.style.transform = `translateY(${progress * -6}%) scale(${1 + progress * 0.04})`;
  }
}
window.addEventListener("scroll", onScrollEffects, { passive: true });
window.addEventListener("resize", onScrollEffects);
onScrollEffects();

// =====================================================
// SCROLL REVEAL
// =====================================================
function observeReveal(){
  const targets = document.querySelectorAll(".reveal:not(.in)");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  targets.forEach(t => io.observe(t));
}
document.querySelectorAll(".trust-card, .about-media, .about-text, .invest-media, .invest-text")
  .forEach(el => el.classList.add("reveal"));
observeReveal();

// =====================================================
// MISC
// =====================================================
document.getElementById("year").textContent = new Date().getFullYear();
renderStat();
