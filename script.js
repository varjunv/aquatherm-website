const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dots button");
let current = 0;
let timer;
function show(i) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle("on", n === current));
  dots.forEach((d, n) => d.classList.toggle("on", n === current));
}
function auto() {
  clearInterval(timer);
  timer = setInterval(() => show(current + 1), 6000);
}
if (slides.length) {
  dots.forEach((d, n) => d.addEventListener("click", () => { show(n); auto(); }));
  auto();
}

function sendEnquiry(subject, fields) {
  const body = fields.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
  window.location.href =
    "mailto:hari.h@aquathermdubai.com?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
}

const form = document.getElementById("enquiryForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    sendEnquiry("Website enquiry: " + d.get("service"), [
      ["Name", d.get("name")],
      ["Company", d.get("company")],
      ["Phone", d.get("phone")],
      ["Service", d.get("service")],
      ["Details", d.get("message")],
    ]);
    document.getElementById("formMsg").textContent = "Opening your email app...";
  });
}

const hvideo = document.querySelector(".hvideo");
if (hvideo && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  hvideo.removeAttribute("autoplay");
  hvideo.pause();
}

const nhs = document.querySelectorAll(".nhslide");
const nhd = document.querySelectorAll(".nhdots button");
const nhsec = document.getElementById("new");
let nhi = 0;
let nht;
function nhshow(i) {
  nhi = (i + nhs.length) % nhs.length;
  nhs.forEach((s, n) => s.classList.toggle("on", n === nhi));
  nhd.forEach((d, n) => d.classList.toggle("on", n === nhi));
}
function nhauto() {
  clearInterval(nht);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  nht = setInterval(() => nhshow(nhi + 1), 3000);
}
if (nhsec && nhs.length > 1) {
  nhd.forEach((d, n) => d.addEventListener("click", () => { nhshow(n); nhauto(); }));
  nhsec.addEventListener("mouseenter", () => clearInterval(nht));
  nhsec.addEventListener("mouseleave", nhauto);
  nhsec.addEventListener("focusin", () => clearInterval(nht));
  nhsec.addEventListener("focusout", nhauto);
  nhauto();
}
