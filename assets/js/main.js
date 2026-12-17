// West Ilsley Fishing Lodge: small progressive enhancements.

// Where enquiries are sent. Replace with the lodge's real booking address.
const ENQUIRY_EMAIL = "bookings@example.com";

document.documentElement.classList.add("js");

// Header turns solid once you scroll past the top of the hero
const header = document.querySelector("[data-header]");
const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile navigation
const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const setMenu = (open) => {
  toggle.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
  header.classList.toggle("menu-open", open);
};
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Reveal sections as they come into view
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

// Gallery lightbox
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImg = document.querySelector("[data-lightbox-img]");
const closeBtn = document.querySelector("[data-lightbox-close]");
let lastFocus = null;
const closeLightbox = () => {
  lightbox.hidden = true;
  lightboxImg.removeAttribute("src");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
};
document.querySelectorAll("[data-full]").forEach((btn) => {
  btn.addEventListener("click", () => {
    lastFocus = btn;
    lightboxImg.src = btn.dataset.full || btn.querySelector("img").src;
    lightboxImg.alt = btn.querySelector("img")?.alt || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  });
});
closeBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lightbox.hidden) closeLightbox(); });

// Copy GPS coordinates
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Copied";
    } catch {
      btn.textContent = btn.dataset.copy;
    }
    setTimeout(() => { btn.textContent = "Copy"; }, 2200);
  });
});

// "Book the barn" preselects the whisky option in the form
document.querySelectorAll("[data-interest]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.getElementById("f-interest");
    if (select) select.value = link.dataset.interest;
  });
});

// Enquiry form: validates, then opens the guest's email app with the details filled in.
const form = document.querySelector("[data-enquiry-form]");
const status = document.querySelector("[data-form-status]");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  let ok = true;
  ["name", "email"].forEach((name) => {
    const input = form.elements[name];
    const valid = input.checkValidity() && input.value.trim() !== "";
    input.closest(".field").classList.toggle("has-error", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    status.textContent = "Please add your name and a valid email address.";
    return;
  }
  const lines = [
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Arriving: ${data.get("arrive") || "-"}`,
    `Leaving: ${data.get("depart") || "-"}`,
    `Guests: ${data.get("guests") || "-"}`,
    `Main interest: ${data.get("interest")}`,
    "",
    data.get("message") || "",
  ];
  const subject = `Enquiry: ${data.get("interest")} (${data.get("name")})`;
  window.location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  status.textContent = `Your email app should open with the enquiry ready to send. If it doesn’t, email ${ENQUIRY_EMAIL}.`;
});
