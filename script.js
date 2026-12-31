const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn?.addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll("nav a").forEach((a) =>
  a.addEventListener("click", () => nav.classList.remove("open"))
);

document.querySelectorAll(".tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  })
);

document.querySelectorAll(".faq button").forEach((btn) =>
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    document.querySelectorAll(".faq").forEach((f) => {
      if (f !== item) f.classList.remove("active");
    });
    item.classList.toggle("active");
    btn.querySelector("span").textContent = item.classList.contains("active") ? "−" : "+";
  })
);

const toast = document.getElementById("toast");
const showToast = (title, msg) => {
  if (!toast) return;
  toast.querySelector("strong").textContent = title;
  toast.querySelector("small").textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 4000);
};

// Backend connect (replace YOUR_FORM_ID with your Formspree ID)
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
const contactForm = document.getElementById("contactForm");
contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(contactForm);
  const payload = Object.fromEntries(formData.entries());

  try {
    if (!FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Submit failed");
    }
    showToast("Thank you!", "Your inquiry has been received.");
    contactForm.reset();
  } catch {
    showToast("Error", "Could not send inquiry. Please try again.");
  }
});

document.getElementById("searchBtn")?.addEventListener("click", () => {
  showToast("Search ready!", "Explore our available properties below.");
  document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
});

const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  topBtn?.classList.toggle("show", window.scrollY > 500);
  const header = document.getElementById("header");
  if (header) {
    header.style.boxShadow = window.scrollY > 20 ? "0 4px 25px #17231d10" : "none";
  }
});
topBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// View All Properties toggle
const viewAllBtn = document.getElementById("viewAllBtn");
const extraProperties = document.querySelectorAll(".extra-property");
if (viewAllBtn) {
  viewAllBtn.addEventListener("click", () => {
    const expanded = viewAllBtn.getAttribute("aria-expanded") === "true";
    extraProperties.forEach((card) => {
      card.hidden = expanded;
    });
    viewAllBtn.setAttribute("aria-expanded", String(!expanded));
    viewAllBtn.innerHTML = expanded
      ? "View all properties <span>→</span>"
      : "Show less properties <span>↑</span>";
    if (expanded) {
      document.getElementById("properties")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

// Favourite buttons
document.getElementById("propertyGrid")?.addEventListener("click", (event) => {
  const button = event.target.closest(".heart");
  if (!button) return;
  button.classList.toggle("liked");
  button.textContent = button.classList.contains("liked") ? "♥" : "♡";
});

// Subtle 3D pointer tilt on desktop
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".property-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-7px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}
