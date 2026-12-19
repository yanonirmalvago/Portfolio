/* ==========================================================
   Nirmal S – Portfolio scripts
   1. Mobile menu   2. Active nav link   3. Scroll reveal
   4. Back-to-top   5. Contact form validation   6. Placeholders
   ========================================================== */
(function () {
  "use strict";

  // Lets CSS know JavaScript is running (so content is never hidden without JS)
  document.documentElement.classList.add("js");

  /* ---------- 1. Mobile menu ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");

  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navToggle.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  }
  navToggle.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("open"));
  });
  // Close the menu after choosing a link, or when pressing Escape
  navLinks.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      setMenu(false);
      navToggle.focus();
    }
  });

  /* ---------- 2. Active navigation highlighting ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));

  function updateActiveLink() {
    var pos = window.scrollY + 120;
    var current = sections[0].id;
    sections.forEach(function (s) {
      if (s.offsetTop <= pos) current = s.id;
    });
    // At the very bottom of the page, highlight the last section
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
      current = sections[sections.length - 1].id;
    }
    links.forEach(function (a) {
      var active = a.getAttribute("href") === "#" + current;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  /* ---------- 4. Back-to-top button ---------- */
  var toTop = document.getElementById("toTop");
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      updateActiveLink();
      toTop.classList.toggle("show", window.scrollY > 500);
      ticking = false;
    });
  });
  updateActiveLink();

  /* ---------- 3. Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- 6. Placeholder social links ---------- */
  // Links still set to "#" do nothing until you add real URLs in index.html
  document.querySelectorAll('a[data-placeholder="true"]').forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); });
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- 5. Contact form validation ---------- */
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var rules = {
    name: function (v) { return v.length >= 2 ? "" : "Enter your name (at least 2 characters)."; },
    email: function (v) { return emailPattern.test(v) ? "" : "Enter a valid email address, like name@example.com."; },
    subject: function (v) { return v.length >= 3 ? "" : "Enter a subject (at least 3 characters)."; },
    message: function (v) { return v.length >= 10 ? "" : "Write a message of at least 10 characters."; }
  };

  function validateField(input) {
    var msg = rules[input.name](input.value.trim());
    var field = input.closest(".field");
    field.classList.toggle("invalid", msg !== "");
    input.setAttribute("aria-invalid", msg !== "" ? "true" : "false");
    document.getElementById(input.id + "-error").textContent = msg;
    return msg === "";
  }

  var inputs = Array.prototype.slice.call(form.querySelectorAll("input, textarea"));
  inputs.forEach(function (input) {
    input.addEventListener("blur", function () { validateField(input); });
    input.addEventListener("input", function () {
      if (input.closest(".field").classList.contains("invalid")) validateField(input);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "";

    var firstInvalid = null;
    inputs.forEach(function (input) {
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    /* No backend is connected, so open the visitor's email app with the message prefilled.
       To send real email: replace this block with a fetch() call to Formspree or similar. */
    var body = "Name: " + form.name.value.trim() + "\nEmail: " + form.email.value.trim() +
               "\n\n" + form.message.value.trim();
    var mailto = "mailto:nirmal.svrn.it@gmail.com?subject=" + encodeURIComponent(form.subject.value.trim()) +
                 "&body=" + encodeURIComponent(body);
    window.location.href = mailto;

    status.textContent = "Your email app should open with the message ready to send.";
    form.reset();
  });
})();
