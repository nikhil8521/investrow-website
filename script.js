document.addEventListener('DOMContentLoaded', () => {

    /* ===================== 1. NAVBAR SCROLL EFFECT ===================== */
    const navbar = document.querySelector('.navbar');

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
            } else {
                navbar.style.boxShadow = 'none';
            }
        });
    }

    /* ===================== 2. SMOOTH SCROLLING ===================== */
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');

            if (targetId && targetId.startsWith('#')) {
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    e.preventDefault();
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    /* ===================== 3. COUNTER ANIMATION ===================== */
    const startCounter = (el) => {
        const target = parseInt(el.innerText.replace('+', ''), 10);
        let current = 0;
        const step = Math.ceil(target / 50);

        const update = () => {
            current += step;
            if (current < target) {
                el.innerText = current + '+';
                requestAnimationFrame(update);
            } else {
                el.innerText = target + '+';
            }
        };

        update();
    };

    /* ===================== 4. INTERSECTION OBSERVER ===================== */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            // Reveal cards
            if (entry.target.classList.contains('card')) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }

            // Start counter
            if (entry.target.classList.contains('stat-item')) {
                const h2 = entry.target.querySelector('h2');
                if (h2 && !h2.dataset.animated) {
                    startCounter(h2);
                    h2.dataset.animated = 'true';
                }
            }
        });
    }, { threshold: 0.2 });

    // Apply observer
    document.querySelectorAll('.card, .stat-item').forEach(el => {
        if (el.classList.contains('card')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.8s ease';
        }
        observer.observe(el);
    });

    /* ===================== 5. CTA BUTTON ===================== */
    const freeBtn = document.querySelector('.btn-free');
    if (freeBtn) {
        freeBtn.addEventListener('click', () => {
            alert("Welcome to Investrow! Let's get started 🚀");
        });
    }

    /* ===================== 6. SLIDER FUNCTIONALITY (MULTI-SECTION) ===================== */
    document.querySelectorAll('.slider-controls').forEach(slider => {

        const section = slider.closest('section');
        if (!section) return;

        const container =
            section.querySelector('.card-container') ||
            section.querySelector('.money-card-container');

        if (!container) return;

        const nextBtn = slider.querySelector('.next-btn');
        const prevBtn = slider.querySelector('.prev-btn');
        const scrollAmount = 380;

        nextBtn?.addEventListener('click', () => {
            container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevBtn?.addEventListener('click', () => {
            container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    });

});
document.addEventListener("DOMContentLoaded", () => {

    /* ================= SERVICES SLIDER ================= */
    const servicesContainer = document.querySelector(".services-section .card-container");
    const servicesNext = document.querySelector(".services-slider .next-btn");
    const servicesPrev = document.querySelector(".services-slider .prev-btn");

    const servicesScroll = 380; // card width + gap

    if (servicesContainer && servicesNext && servicesPrev) {
        servicesNext.addEventListener("click", () => {
            servicesContainer.scrollBy({
                left: servicesScroll,
                behavior: "smooth"
            });
        });

        servicesPrev.addEventListener("click", () => {
            servicesContainer.scrollBy({
                left: -servicesScroll,
                behavior: "smooth"
            });
        });
    }

    /* ================= MONEY MOVE IMAGE SLIDER ================= */
    const moneyContainer = document.querySelector(".money-image-container");
    const moneyNext = document.querySelector(".money-slider .next-btn");
    const moneyPrev = document.querySelector(".money-slider .prev-btn");

    const moneyScroll = 300; // image card width

    if (moneyContainer && moneyNext && moneyPrev) {
        moneyNext.addEventListener("click", () => {
            moneyContainer.scrollBy({
                left: moneyScroll,
                behavior: "smooth"
            });
        });

        moneyPrev.addEventListener("click", () => {
            moneyContainer.scrollBy({
                left: -moneyScroll,
                behavior: "smooth"
            });
        });
    }

});
// ================= ORANGE CTA INTERACTIONS =================
document.addEventListener("DOMContentLoaded", () => {

  /* -------- GOAL TAG SELECTION -------- */
  const goalTags = document.querySelectorAll(".goal-tags span");

  goalTags.forEach(tag => {
    tag.addEventListener("click", () => {
      goalTags.forEach(t => t.classList.remove("active"));
      tag.classList.add("active");
    });
  });

  /* -------- NEXT PROCESS BUTTON -------- */
  const nextBtn = document.querySelector(".btn-next");

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const age = document.querySelectorAll(".cta-card input")[0].value;
      const expense = document.querySelectorAll(".cta-card input")[1].value;
      const savings = document.querySelectorAll(".cta-card input")[2].value;

      if (!age || !expense || !savings) {
        alert("Please fill all fields to continue 🙂");
        return;
      }

      alert(
        `Thanks! 🚀\n\n` +
        `Retirement Age: ${age}\n` +
        `Monthly Expense: ₹${expense}\n` +
        `Monthly Savings: ₹${savings}\n\n` +
        `Your plan will be shared shortly.`
      );
    });
  }

  /* -------- CANCEL BUTTON -------- */
  const cancelBtn = document.querySelector(".btn-cancel");

  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      document.querySelectorAll(".cta-card input").forEach(input => {
        input.value = "";
      });

      goalTags.forEach(t => t.classList.remove("active"));
      goalTags[0].classList.add("active");
    });
  }

});
// ================= FINAL CTA BUTTON =================
document.addEventListener("DOMContentLoaded", () => {
  const ctaBtn = document.querySelector(".cta-btn");

  if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
      alert("🚀 Let’s get started! Your journey begins now.");
    });
  }
});
// ================= CALCULATOR CARD CLICK =================
document.querySelectorAll(".calc-card").forEach(card => {
  card.addEventListener("click", () => {
    alert("Calculator coming soon 🚀");
  });
});
// ================= SWP PERFORMANCE NAVIGATION =================
document.querySelectorAll(".calc-card").forEach(card => {
  const title = card.querySelector("h4");

  if (title && title.innerText.toLowerCase().includes("swp")) {
    card.addEventListener("click", () => {
      window.location.href = "swp-performance.html";
    });
  }
});

// ===== EMAIL CLICK (WORKING) =====
document.addEventListener("DOMContentLoaded", () => {
  const emailBox = document.querySelector(".email-click");

  if (emailBox) {
    emailBox.style.cursor = "pointer";

    emailBox.addEventListener("click", () => {
      window.location.href = "mailto:info@investrow.in";
    });
  }
});
// ===== SWP FORM → EMAIL (WORKING) =====
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".swp-form-card");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const phone = form.querySelectorAll('input[type="text"]')[1].value.trim();
    const message = form.querySelector("textarea").value.trim();

    if (!name || !email || !phone || !message) {
      alert("Please fill all fields");
      return;
    }

    const body =
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n\n` +
      `Message:\n${message}`;

    window.location.href =
      `mailto:info@investrow.in?subject=SWP Inquiry&body=${encodeURIComponent(body)}`;
  });
});

// FAQ Accordion - WORKING
document.querySelectorAll(".faq-item").forEach(item => {
  item.addEventListener("click", () => {

    // close other open items
    document.querySelectorAll(".faq-item").forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    // toggle current
    item.classList.toggle("active");
  });
});

