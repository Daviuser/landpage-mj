const CFG = {
  phone: "5575981014188",
  message:
    "Olá! Encontrei o site da estética automotiva e gostaria de conhecer os serviços e consultar os valores.",
};

const whatsappBaseUrl = `https://wa.me/${CFG.phone}`;

document.querySelectorAll("[data-wa]").forEach((link) => {
  const service = link.dataset.wa;
  const message = service
    ? `${CFG.message} Tenho interesse em: ${service}.`
    : CFG.message;

  link.href = `${whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.getElementById("yr").textContent = new Date().getFullYear();

const header = document.getElementById("hd");
const nav = document.getElementById("nav");
const menuButton = document.querySelector(".burger");

function updateHeader() {
  header.classList.toggle("s", window.scrollY > 40);
}

function setMenuOpen(isOpen) {
  nav.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu" : "Abrir menu",
  );
  document.body.style.overflow = isOpen ? "hidden" : "";
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
menuButton.addEventListener("click", () => {
  setMenuOpen(!nav.classList.contains("open"));
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});
nav.addEventListener("click", (event) => {
  if (event.target === nav) setMenuOpen(false);
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 900 && nav.classList.contains("open")) {
    setMenuOpen(false);
  }
});

const navLinks = [...nav.querySelectorAll("a")];
const sectionIds = ["inicio", "servicos", "resultados", "veiculos", "diferenciais", "contato"];

sectionIds.forEach((id) => {
  const section = document.getElementById(id);
  if (!section) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle("on", link.getAttribute("href") === `#${id}`);
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );

  observer.observe(section);
});

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (window.gsap && !prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTimeline
    .from(".hero .ph", {
      clipPath: "inset(0 0 100% 0)",
      duration: 1.1,
      ease: "power4.inOut",
    })
    .from("header", { opacity: 0, y: -16, duration: 0.7 }, "-=0.4")
    .from(".hero h1 .ln>span", { yPercent: 110, duration: 1, stagger: 0.12 }, "-=0.5")
    .from(".hero [data-i]", { opacity: 0, y: 18, duration: 0.7, stagger: 0.1 }, "-=0.5");

  gsap.to(".hero .ph>img", {
    yPercent: 8,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  document.querySelectorAll("[data-split]").forEach((heading) => {
    const parts = heading.innerHTML
      .split(/(<[^>]+>[^<]*<\/[^>]+>|\s+)/)
      .filter(Boolean);

    heading.innerHTML = parts
      .map((part) =>
        /^\s+$/.test(part)
          ? " "
          : `<span class="ln"><span>${part}</span></span>`,
      )
      .join("");

    gsap.from(heading.querySelectorAll(".ln>span"), {
      yPercent: 110,
      duration: 0.9,
      stagger: 0.06,
      ease: "power3.out",
      scrollTrigger: { trigger: heading, start: "top 85%" },
    });
  });

  document.querySelectorAll("[data-mask]").forEach((mask) => {
    gsap.from(mask, {
      clipPath: "inset(100% 0 0 0)",
      duration: 1.2,
      ease: "power4.inOut",
      scrollTrigger: { trigger: mask, start: "top 85%" },
    });

    const image = mask.querySelector("img");
    if (image) {
      gsap.fromTo(image, { yPercent: -5 }, {
        yPercent: 5,
        ease: "none",
        scrollTrigger: { trigger: mask, scrub: true },
      });
    }
  });

  gsap.utils.toArray(".sv .tx").forEach((text) => {
    gsap.from(text.children, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: { trigger: text, start: "top 80%" },
    });
  });

  gsap.from(".vg a", {
    y: 70,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: { trigger: ".vg", start: "top 80%" },
  });
  gsap.from(".dl li", {
    opacity: 0,
    y: 30,
    duration: 0.7,
    stagger: 0.12,
    scrollTrigger: { trigger: ".dl", start: "top 80%" },
  });
  gsap.from(".wa", { scale: 0, duration: 0.6, delay: 2, ease: "back.out(2)" });
}
