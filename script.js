// Raji Folashayo — portfolio website behaviour.
// Mobile menu, scroll reveal, project videos (one at a time), CUPSHE
// screenshot viewer, testimonial slider, and the enquiry form.
// The form itself is Netlify Forms-ready (see index.html): on Netlify it
// submits natively and redirects to /thank-you.html. This script only
// validates first, and offers a pre-filled WhatsApp alternative.
(function () {
  "use strict";

  /* Mobile menu */
  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var open = mobileNav.hidden;
      mobileNav.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close website menu" : "Open website menu");
      toggle.querySelector("span").innerHTML = open ? "&times;" : "&#9776;";
    });
    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        mobileNav.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open website menu");
        toggle.querySelector("span").innerHTML = "&#9776;";
      }
    });
  }

  /* Scroll reveal (respects reduced motion) */
  var revealEls = document.querySelectorAll(".reveal");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || typeof IntersectionObserver === "undefined") {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px 12% 0px" });
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* Only one project video plays at a time */
  var videos = document.querySelectorAll(".project-media video");
  videos.forEach(function (video) {
    video.addEventListener("play", function () {
      videos.forEach(function (other) {
        if (other !== video && !other.paused) other.pause();
      });
    });
  });

  /* CUPSHE full screenshot viewer */
  var dialog = document.getElementById("screenshot-dialog");
  if (dialog) {
    var lastFocus = null;
    var openDialog = function () {
      lastFocus = document.activeElement;
      dialog.hidden = false;
      document.body.style.overflow = "hidden";
      var closeBtn = dialog.querySelector("[data-close-screenshot]");
      if (closeBtn) closeBtn.focus();
    };
    var closeDialog = function () {
      dialog.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    document.querySelectorAll("[data-open-screenshot]").forEach(function (btn) {
      btn.addEventListener("click", openDialog);
    });
    dialog.querySelector("[data-close-screenshot]").addEventListener("click", closeDialog);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeDialog();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !dialog.hidden) closeDialog();
    });
  }

  /* Testimonial slider */
  var slider = document.querySelector("[data-review-slider]");
  if (slider) {
    var reviews = Array.prototype.slice.call(slider.querySelectorAll("[data-review]"));
    var dotsWrap = slider.querySelector("[data-review-dots]");
    var index = 0;
    var dots = reviews.map(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Show testimonial " + (i + 1));
      dot.addEventListener("click", function () { show(i); });
      dotsWrap.appendChild(dot);
      return dot;
    });
    var show = function (next) {
      index = (next + reviews.length) % reviews.length;
      reviews.forEach(function (review, i) { review.hidden = i !== index; });
      dots.forEach(function (dot, i) {
        dot.setAttribute("aria-pressed", String(i === index));
      });
      dotsWrap.setAttribute("aria-label", "Testimonial " + (index + 1) + " of " + reviews.length);
    };
    slider.querySelector("[data-review-prev]").addEventListener("click", function () { show(index - 1); });
    slider.querySelector("[data-review-next]").addEventListener("click", function () { show(index + 1); });
    show(0);
  }

  /* Enquiry form */
  var form = document.querySelector(".enquiry-form");
  if (form) {
    var serviceSelect = form.querySelector("#enquiry-service");
    var status = form.querySelector("[data-form-status]");

    // "Enquire about this service" / "Start a Conversation" preselect the service.
    document.querySelectorAll("[data-enquire]").forEach(function (link) {
      link.addEventListener("click", function () {
        var wanted = link.getAttribute("data-enquire");
        for (var i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].value === wanted) {
            serviceSelect.value = wanted;
            break;
          }
        }
      });
    });

    var field = function (name) { return form.elements[name]; };
    var setError = function (name, message) {
      var el = form.querySelector('[data-error-for="' + name + '"]');
      if (!el) return;
      el.textContent = message || "";
      el.hidden = !message;
    };
    var validate = function () {
      var ok = true;
      var firstBad = null;
      var check = function (name, valid, message) {
        setError(name, valid ? "" : message);
        if (!valid) {
          ok = false;
          if (!firstBad) firstBad = field(name);
        }
      };
      check("name", field("name").value.trim().length > 0, "Please add your full name.");
      check("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field("email").value.trim()),
        "Please add a valid email address so Raji can reply.");
      check("service", serviceSelect.value.length > 0, "Please choose the service you need.");
      check("description", field("description").value.trim().length >= 10,
        "Tell Raji a little about your project (at least a sentence).");
      if (firstBad) firstBad.focus();
      return ok;
    };
    var message = function () {
      var lines = [
        "Name: " + field("name").value.trim(),
        "Email: " + field("email").value.trim()
      ];
      if (field("company").value.trim()) lines.push("Business / company: " + field("company").value.trim());
      lines.push("Service required: " + serviceSelect.value);
      if (field("budget").value.trim()) lines.push("Estimated budget: " + field("budget").value.trim());
      if (field("timeline").value.trim()) lines.push("Expected timeline: " + field("timeline").value.trim());
      lines.push("", "Project description:", field("description").value.trim());
      return lines.join("\n");
    };

    // Native submit -> Netlify Forms -> /thank-you.html. Validate first so
    // visitors get clear, immediate corrections.
    form.addEventListener("submit", function (event) {
      status.hidden = true;
      if (!validate()) event.preventDefault();
    });

    var whatsappBtn = form.querySelector("[data-send-whatsapp]");
    whatsappBtn.addEventListener("click", function () {
      status.hidden = true;
      if (!validate()) return;
      var text = encodeURIComponent(
        "Hello Raji, I'd like to discuss a project.\n\n" + message()
      );
      window.open("https://wa.me/2347073354682?text=" + text, "_blank", "noopener,noreferrer");
      status.textContent = "WhatsApp should now be open with your enquiry ready — press send there to deliver it. Thank you!";
      status.hidden = false;
    });
  }

  /* Footer year */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
