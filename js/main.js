// Bhumi Kalapa — shared behaviour across pages

document.addEventListener("DOMContentLoaded", () => {
  // Sticky header background on scroll
  const header = document.getElementById("siteHeader");
  if (header) {
    const onScroll = () =>
      header.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
  }

  // Mobile nav toggle
  const burger = document.getElementById("burgerBtn");
  const navLinks = document.getElementById("navLinks");
  const navClose = document.getElementById("navClose");
  if (burger && navLinks) {
    burger.addEventListener("click", (e) => {
      e.stopPropagation();
      navLinks.classList.toggle("open");
    });
    navLinks
      .querySelectorAll("a")
      .forEach((a) =>
        a.addEventListener("click", () => navLinks.classList.remove("open"))
      );

    // X button inside the mobile menu closes it
    if (navClose) {
      navClose.addEventListener("click", () =>
        navLinks.classList.remove("open")
      );
    }

    // Clicking anywhere outside the open mobile menu closes it
    document.addEventListener("click", (e) => {
      const isOpen = navLinks.classList.contains("open");
      if (!isOpen) return;
      const clickedInsideNav = navLinks.contains(e.target);
      const clickedBurger = burger.contains(e.target);
      if (!clickedInsideNav && !clickedBurger) {
        navLinks.classList.remove("open");
      }
    });
  }

  // Highlight the current page in the nav
  if (navLinks) {
    const current = window.location.pathname.split("/").pop() || "index.html";
    navLinks.querySelectorAll("a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === current) a.classList.add("active");
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  // Footer year
  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // Contact form (static — no backend wired up)
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = document.getElementById("formStatus");
      if (note) {
        note.textContent =
          "Terima kasih — pesan Anda tercatat. Tim kami akan menghubungi Anda kembali.";
      }
      form.reset();
    });
  }

  // ---- Beli Sekarang / marketplace picker modal ----
  const modal = document.getElementById("buyModal");
  if (modal) {
    const nameEl = document.getElementById("modalProductName");
    const priceEl = document.getElementById("modalProductPrice");
    const shopeeLink = document.getElementById("marketShopee");
    const tiktokLink = document.getElementById("marketTiktok");
    const tokopediaLink = document.getElementById("marketTokopedia");

    const openModal = (name, price) => {
      if (nameEl) nameEl.textContent = name;
      if (priceEl) priceEl.textContent = price;

      const query = encodeURIComponent("Bhumi Kalapa " + name);
      if (shopeeLink)
        shopeeLink.href = "https://shopee.co.id/search?keyword=" + query;
      if (tiktokLink)
        tiktokLink.href = "https://www.tiktok.com/search?q=" + query;
      if (tokopediaLink)
        tokopediaLink.href =
          "https://www.tokopedia.com/search?st=product&q=" + query;

      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    };

    document.querySelectorAll(".buy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(
          btn.dataset.name || "Produk Bhumi Kalapa",
          btn.dataset.price || ""
        );
      });
    });

    const closeBtn = document.getElementById("modalClose");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }
});
