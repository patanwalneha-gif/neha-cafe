document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = navLinks ? navLinks.querySelectorAll("a") : [];
  const sections = document.querySelectorAll("main section[id]");
  const yearEl = document.getElementById("year");

  // Set current footer year
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile menu toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Navbar shadow & active section link on scroll
  const handleScroll = () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 24);
    }

    let currentId = "";
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      const height = section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        currentId = section.getAttribute("id");
      }
    });

    navItems.forEach((link) => {
      const hrefId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", hrefId === currentId);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Menu category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      menuCards.forEach((card) => {
        const matches = category === "all" || card.dataset.category === category;
        card.classList.toggle("hidden-item", !matches);
      });
    });
  });

  // Booking Form Validation & Confirmation Message
  const bookingForm = document.getElementById("bookingForm");
  const bookingDateInput = document.getElementById("bookingDate");
  const guestsInput = document.getElementById("guests");
  const phoneInput = document.getElementById("phone");
  const emailInput = document.getElementById("email");
  const notesInput = document.getElementById("notes");

  const guestsError = document.getElementById("guestsError");
  const dateError = document.getElementById("dateError");
  const phoneError = document.getElementById("phoneError");
  const emailError = document.getElementById("emailError");

  const bookingConfirmation = document.getElementById("bookingConfirmation");
  const confirmationDetails = document.getElementById("confirmationDetails");
  const newBookingBtn = document.getElementById("newBookingBtn");

  // Prevent selecting past dates
  if (bookingDateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    bookingDateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  const clearErrors = () => {
    guestsError.textContent = "";
    dateError.textContent = "";
    phoneError.textContent = "";
    emailError.textContent = "";
  };

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();

      const guests = guestsInput.value.trim();
      const dateVal = bookingDateInput.value.trim();
      const phone = phoneInput.value.trim();
      const email = emailInput.value.trim();
      const notes = notesInput.value.trim();

      let isValid = true;

      if (!guests) {
        guestsError.textContent = "Please select the number of guests.";
        isValid = false;
      }

      if (!dateVal) {
        dateError.textContent = "Please choose a reservation date.";
        isValid = false;
      }

      const digitsOnly = phone.replace(/\D/g, "");
      if (!phone || digitsOnly.length < 7) {
        phoneError.textContent = "Please enter a valid phone number.";
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      if (!isValid) return;

      const formattedDate = new Date(`${dateVal}T00:00:00`).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      const bookingRef = `EE-${Math.floor(100000 + Math.random() * 900000)}`;

      confirmationDetails.innerHTML = `
        <div class="confirm-row">
          <dt>Booking Reference</dt>
          <dd>${bookingRef}</dd>
        </div>
        <div class="confirm-row">
          <dt>Guests</dt>
          <dd>${guests}</dd>
        </div>
        <div class="confirm-row">
          <dt>Date</dt>
          <dd>${formattedDate}</dd>
        </div>
        <div class="confirm-row">
          <dt>Phone Number</dt>
          <dd>${phone}</dd>
        </div>
        <div class="confirm-row">
          <dt>Email ID</dt>
          <dd>${email}</dd>
        </div>
        ${
          notes
            ? `<div class="confirm-row"><dt>Notes</dt><dd>${notes}</dd></div>`
            : ""
        }
      `;

      bookingForm.classList.add("hidden");
      bookingConfirmation.classList.remove("hidden");
    });
  }

  if (newBookingBtn && bookingForm && bookingConfirmation) {
    newBookingBtn.addEventListener("click", () => {
      bookingForm.reset();
      clearErrors();
      bookingConfirmation.classList.add("hidden");
      bookingForm.classList.remove("hidden");
    });
  }
});