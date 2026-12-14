/* ===== Arafat Hossen · Portfolio · script.js ===== */

/* ---------- ALL YOUR CONTENT LIVES HERE ---------- */
const CONTENT = {
  brand: "Arafat Hossen",
  first: "Arafat",
  last: "Hossen",
  badge: "Open to finance internships",
  tagline: "BBA student in Finance, turning financial data into clear decisions.",
  tools: ["Excel", "Word", "PowerPoint", "Canva"],
  stats: [
    ["3.94", "CGPA / 4.00"],
    ["4×", "VC’s Award"],
    ["2×", "Dean’s Award"]
  ],
  skills: ["Ratio analysis", "Excel", "Capital budgeting", "Altman Z-score", "Cash handling", "Communication"],

  cases: [
    {
      title: "Altman Z-score of cement companies",
      text: "Group report and presentation applying the Altman Z-score model to cement companies.",
      tags: ["Altman Z-score", "Group report", "Presentation"]
    },
    {
      title: "Financial statement & ratio analysis",
      text: "Group analysis and written report built on financial statement and ratio analysis.",
      tags: ["Ratios", "Financial statements", "Report"]
    },
    {
      title: "Capital budgeting in Excel",
      text: "Capital budgeting analysis built and calculated in Excel.",
      tags: ["Capital budgeting", "Excel"]
    }
  ],

  experience: [
    {
      role: "Account Opening Assistant",
      org: "M/S Bhai Bhai International Travel Agent (NAGAD Distribution House) · Patiya, Chattogram",
      when: "Jan 2021 – Jun 2021",
      points: [
        "Facilitated beneficiary registration and data verification across 40 unions.",
        "Coordinated with Union Parishad officials and an 8-member field team."
      ]
    },
    {
      role: "Assistant Cashier",
      org: "M/S Bhai Bhai International Travel Agent (NAGAD Distribution House) · Patiya, Chattogram",
      when: "Mar 2020 – Sep 2020",
      points: [
        "Supported daily cash handling and financial transactions.",
        "Assisted with cash management and transaction records."
      ]
    },
    {
      role: "Distribution Sales Officer (DSO)",
      org: "M/S Bhai Bhai International Travel Agent (NAGAD Distribution House) · Patiya, Chattogram",
      when: "Apr 2019 – Dec 2019",
      points: [
        "Managed cash and e-money distribution to 35 Nagad agent points.",
        "Ensured smooth daily transactions and agent coordination."
      ]
    }
  ],

  awards: [
    { count: "4", title: "Vice Chancellor’s Award", text: "Awarded four times for achieving a semester GPA of 3.90–4.00." },
    { count: "2", title: "Dean’s Award", text: "Awarded two times for achieving a semester GPA of 3.75–3.89." }
  ],

  aboutTitle: "I turn numbers into decisions.",
  about: [
    "I’m a BBA student at the University of Asia Pacific, majoring in Finance with a minor in Supply Chain Management.",
    "I enjoy financial analysis, Excel modelling and hands-on cash and transaction work. I’m looking for a finance internship at a bank or financial institution."
  ],
  strengths: ["Financial analysis", "Excel modelling", "Cash & records handling"],
  education: [
    { school: "University of Asia Pacific", detail: "BBA · Finance major, Supply Chain Management minor · 2023 – Present · CGPA 3.94/4.00 (through 7th semester)" },
    { school: "Patiya Government College", detail: "HSC, Business Studies · 2021 · GPA 4.75/5.00" },
    { school: "Patiya Model High School", detail: "SSC, Business Studies · 2019 · GPA 4.39/5.00" }
  ],
  volunteering: "Volunteer, Pathful Patiya: humanitarian food-distribution activities.",

  contact: {
    title: "Let’s talk about an internship.",
    email: "arfathossainsharif8888@gmail.com",
    phoneShow: "01835358888",
    whatsapp: "8801835358888",
    location: "Tejgaon, Dhaka",
    cv: "Arafat-Hossen-CV.pdf",
    socials: [
      { name: "LinkedIn", url: "https://linkedin.com/in/arafat-hossen-171a37257" },
      { name: "Portfolio", url: "https://sites.google.com/uap-bd.edu/arafat-hossen" }
    ]
  }
};

/* ---------- RENDER ---------- */
const $ = (s, el = document) => el.querySelector(s);
const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
const C = CONTENT;

function render() {
  document.title = C.brand + " · Finance Student";
  set("#brand", C.brand);
  set("#badge-text", C.badge);
  set("#h-name", C.first + "<br>" + C.last);
  set("#h-tag", C.tagline);
  set("#h-tools", C.tools.map(t => `<span>${t}</span>`).join(""));
  set("#h-stats", C.stats.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join(""));

  const loop = C.skills.concat(C.skills).concat(C.skills).concat(C.skills);
  set("#track", loop.map(s => `<span>${s}</span>`).join(""));

  set("#cases", C.cases.map((c, i) => `
    <article class="card rv">
      <span class="num">0${i + 1}</span>
      <h3>${c.title}</h3>
      <p>${c.text}</p>
      <div class="chips">${c.tags.map(t => `<span>${t}</span>`).join("")}</div>
    </article>`).join(""));

  set("#exp", C.experience.map(e => `
    <div class="tl-item rv">
      <div><h3>${e.role}</h3><small>${e.org}</small></div>
      <ul>${e.points.map(p => `<li>${p}</li>`).join("")}</ul>
      <div class="when">${e.when}</div>
    </div>`).join(""));

  set("#awards", C.awards.map(a => `
    <div class="award rv">
      <div class="big">${a.count}<sup>×</sup></div>
      <h3>${a.title}</h3>
      <p>${a.text}</p>
    </div>`).join(""));

  set("#about-title", C.aboutTitle);
  set("#about-text", C.about.map(p => `<p>${p}</p>`).join(""));
  set("#pills", C.strengths.map(s => `<span>${s}</span>`).join(""));
  set("#edu", C.education.map(e => `<p><b>${e.school}</b><br>${e.detail}</p>`).join("") + `<p>${C.volunteering}</p>`);

  const k = C.contact;
  set("#contact-title", k.title);
  set("#crows", `
    <div class="crow"><b>Email</b><a href="mailto:${k.email}">${k.email}</a><button class="copy" data-copy="${k.email}">Copy</button></div>
    <div class="crow"><b>WhatsApp</b><a href="https://wa.me/${k.whatsapp}" target="_blank" rel="noopener">+${k.whatsapp}</a><a class="copy" href="https://wa.me/${k.whatsapp}" target="_blank" rel="noopener">Message</a></div>
    <div class="crow"><b>Phone</b><a href="tel:${k.phoneShow}">${k.phoneShow}</a><span>${k.location}</span></div>
    <div class="crow"><b>CV</b><a href="${k.cv}" download>Download my CV (PDF)</a><a class="copy" href="${k.cv}" download>Download</a></div>`);
  set("#socials", k.socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.name} ↗</a>`).join(""));
  set("#year", new Date().getFullYear());
  const cv = $("#cv-btn"); if (cv) cv.href = k.cv;
}

/* ---------- LOADER ---------- */
function loader() {
  const L = $("#loader"), tc = $("#tc");
  if (!L) return;
  const t0 = performance.now(), dur = 850;
  const pad = n => String(n).padStart(2, "0");
  (function tick(now) {
    const p = Math.min(1, ((now || performance.now()) - t0) / dur);
    const f = Math.floor(p * 86400 * 24) % 24, s = Math.floor(p * 59), m = Math.floor(p * 12);
    tc.textContent = "REC 00:" + pad(m) + ":" + pad(s) + ":" + pad(f);
    if (p < 1) requestAnimationFrame(tick); else L.classList.add("done");
  })();
}

/* ---------- NAV + PROGRESS + SCROLL REVEAL ---------- */
function scrollStuff() {
  const nav = $(".nav"), bar = $(".progress");
  let last = 0, ticking = false;
  function onScroll() {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
    if (y > last && y > 120) nav.classList.add("hide"); else nav.classList.remove("hide");
    last = y; ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  const items = document.querySelectorAll(".rv");
  if (!("IntersectionObserver" in window)) { items.forEach(i => i.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  items.forEach(i => io.observe(i));
}

/* ---------- COPY BUTTONS ---------- */
function copyButtons() {
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const text = b.dataset.copy;
    const done = () => { const o = b.textContent; b.textContent = "Copied ✓"; setTimeout(() => b.textContent = o, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, done);
    else { const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); done(); }
  });
}

/* ---------- EFFECT: IRON MAN MASK REVEAL ---------- */
function maskReveal() {
  const box = $("#reveal");
  if (!box) return;
  const top = $(".top", box), ring = $(".ring", box), topImg = $(".top img", box);

  // placeholder until me-mask.png exists: red + gold "armour" look
  topImg.addEventListener("error", () => {
    topImg.remove();
    top.style.background = "radial-gradient(circle at 50% 38%,#ffd166 0 14%,#d6232a 15% 60%,#6b0f12 100%)";
  });

  let tx = 0, ty = 0, cx = 0, cy = 0, tr = 0, cr = 0, inside = false, pressed = false, raf = null;
  const w = () => box.getBoundingClientRect().width;
  const pos = e => { const r = box.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; };
  const aim = () => { tr = pressed ? w() * .32 : inside ? w() * .2 : 0; start(); };

  function draw() {
    cx += (tx - cx) * .18; cy += (ty - cy) * .18; cr += (tr - cr) * .18;
    box.style.setProperty("--mx", cx + "px");
    box.style.setProperty("--my", cy + "px");
    box.style.setProperty("--r", Math.max(0, cr) + "px");
    ring.style.width = ring.style.height = (cr * 2) + "px";
    ring.style.transform = "translate(" + (cx - cr) + "px," + (cy - cr) + "px)";
    box.classList.toggle("on", cr > 2);
    const still = Math.abs(tx - cx) < .3 && Math.abs(ty - cy) < .3 && Math.abs(tr - cr) < .3;
    raf = still ? null : requestAnimationFrame(draw);
  }
  function start() { if (!raf) raf = requestAnimationFrame(draw); }

  box.addEventListener("pointerenter", e => { pos(e); if (!inside) { cx = tx; cy = ty; } inside = true; aim(); });
  box.addEventListener("pointermove", e => { pos(e); start(); });
  box.addEventListener("pointerdown", e => { pos(e); cx = tx; cy = ty; inside = true; pressed = true; aim(); });
  box.addEventListener("pointerup", e => { pressed = false; if (e.pointerType === "touch") inside = false; aim(); });
  box.addEventListener("pointercancel", () => { pressed = false; inside = false; aim(); });
  box.addEventListener("pointerleave", () => { pressed = false; inside = false; aim(); });
}

/* ---------- START ---------- */
render();
loader();
scrollStuff();
copyButtons();
maskReveal();