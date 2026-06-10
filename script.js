// ===== Phase de choix (gate) =====
const gate = document.getElementById("gate");
function closeGate(targetId) {
  gate.classList.add("hidden");
  document.body.classList.remove("gate-open");
  if (targetId) {
    // On attend la fin du fondu avant de scroller vers la section choisie
    setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    }, 350);
  }
}
if (sessionStorage.getItem("hsdGateSeen")) {
  gate.classList.add("hidden");
} else {
  document.body.classList.add("gate-open");
}
gate.querySelectorAll(".gate__half").forEach((btn) =>
  btn.addEventListener("click", () => {
    sessionStorage.setItem("hsdGateSeen", btn.dataset.target);
    closeGate(btn.dataset.target);
  })
);
document.getElementById("gateSkip").addEventListener("click", () => {
  sessionStorage.setItem("hsdGateSeen", "skip");
  closeGate(null);
});

// ===== Année dynamique dans le footer =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Navbar : fond au scroll =====
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// ===== Menu mobile =====
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// ===== Reveal au scroll =====
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  io.observe(el);
});

// ===== Compteurs animés =====
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
function animateCount(el) {
  const target = +el.dataset.count;
  const raw = el.dataset.raw === "1"; // afficher la valeur brute (ex: année)
  const suffix = el.dataset.suffix || "";
  const dur = 1400;
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const p = Math.min((ts - start) / dur, 1);
    const val = Math.round(target * easeOut(p));
    el.textContent = (raw ? target : val.toLocaleString("fr-FR")) + suffix;
    if (p < 1) requestAnimationFrame(step);
    else el.dataset.done = "1";
  };
  requestAnimationFrame(step);
}
const countIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animateCount(e.target);
        countIO.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll(".stat__num").forEach((el) => countIO.observe(el));

// ===== Compteur de membres en temps réel (API publique Discord) =====
const INVITE_CODE = "hsd"; // discord.gg/hsd
async function updateLiveCounts() {
  try {
    const res = await fetch(
      `https://discord.com/api/v9/invites/${INVITE_CODE}?with_counts=true`
    );
    if (!res.ok) return;
    const data = await res.json();
    const total = data.approximate_member_count;
    const online = data.approximate_presence_count;

    const membersEl = document.querySelector('[data-stat="membres"]');
    if (membersEl && total) {
      membersEl.dataset.count = total;
      // Si l'animation est déjà passée, on met la valeur à jour directement
      if (membersEl.dataset.done) {
        membersEl.textContent = total.toLocaleString("fr-FR");
      }
    }

    const onlineEl = document.getElementById("onlineCount");
    if (onlineEl && online) {
      onlineEl.textContent = `${online.toLocaleString("fr-FR")} en ligne`;
      onlineEl.hidden = false;
    }
  } catch {
    /* hors-ligne ou API indisponible : on garde la valeur par défaut */
  }
}
updateLiveCounts();
setInterval(updateLiveCounts, 60000);
