(function () {
    "use strict";

    /* Mobile nav */
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("site-nav");
    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            var open = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
        });
    }

    /* Destinations: sync filters from URL and filter cards */
    var destGrid = document.getElementById("destinationsGrid");
    var regionSelect = document.getElementById("region");
    var categorySelect = document.getElementById("category");
    var emptyMsg = document.getElementById("destinationsEmpty");

    function applyDestinationFilters() {
        if (!destGrid || !regionSelect || !categorySelect) return;

        var params = new URLSearchParams(window.location.search);
        var region = params.get("region") || "";
        var category = params.get("category") || "";

        regionSelect.value = region;
        categorySelect.value = category;

        var cards = destGrid.querySelectorAll(".destination-card");
        var visible = 0;
        cards.forEach(function (card) {
            var r = card.getAttribute("data-region") || "";
            var c = card.getAttribute("data-category") || "";
            var ok =
                (region === "" || r === region) &&
                (category === "" || c === category);
            card.hidden = !ok;
            if (ok) visible += 1;
        });

        if (emptyMsg) {
            emptyMsg.hidden = visible !== 0;
        }
        if (destGrid) {
            destGrid.hidden = visible === 0;
        }
    }

    applyDestinationFilters();

    var filterForm = document.getElementById("destinationsFilterForm");
    if (filterForm) {
        filterForm.addEventListener("submit", function () {
            /* allow normal GET navigation */
        });
    }

    /* Contact: prefill package from ?package= */
    var pkgInput = document.getElementById("package_or_destination");
    if (pkgInput) {
        var q = new URLSearchParams(window.location.search).get("package");
        if (q) {
            pkgInput.value = q;
        }
    }

    /* Contact form: client-side validation + demo success */
    var bookingForm = document.getElementById("bookingForm");
    var inquirySuccess = document.getElementById("inquirySuccess");
    var inquiryError = document.getElementById("inquiryError");
    var inquiryErrorList = document.getElementById("inquiryErrorList");

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    if (bookingForm && inquiryError && inquiryErrorList) {
        bookingForm.addEventListener("submit", function (e) {
            e.preventDefault();
            if (inquirySuccess) inquirySuccess.hidden = true;
            inquiryError.hidden = true;
            inquiryErrorList.innerHTML = "";

            var fullName = (bookingForm.querySelector("#full_name") || {}).value.trim();
            var email = (bookingForm.querySelector("#email") || {}).value.trim();
            var phone = (bookingForm.querySelector("#phone") || {}).value.trim();
            var pod = (bookingForm.querySelector("#package_or_destination") || {}).value.trim();
            var travelDate = (bookingForm.querySelector("#travel_date") || {}).value;
            var guests = parseInt((bookingForm.querySelector("#guests") || {}).value, 10) || 0;
            var message = (bookingForm.querySelector("#message") || {}).value;

            var errors = [];
            if (fullName === "" || fullName.length > 150) {
                errors.push("Please enter your full name (max 150 characters).");
            }
            if (!isValidEmail(email)) {
                errors.push("Please enter a valid email address.");
            }
            if (phone.length > 40) {
                errors.push("Phone number is too long.");
            }
            if (pod === "" || pod.length > 200) {
                errors.push("Please choose or describe a package or destination.");
            }
            if (travelDate === "") {
                errors.push("Please select a preferred travel date.");
            }
            if (guests < 1 || guests > 50) {
                errors.push("Guests must be between 1 and 50.");
            }
            if (message.length > 5000) {
                errors.push("Message is too long.");
            }

            if (errors.length) {
                errors.forEach(function (err) {
                    var li = document.createElement("li");
                    li.textContent = err;
                    inquiryErrorList.appendChild(li);
                });
                inquiryError.hidden = false;
                return;
            }

            bookingForm.reset();
            if (inquirySuccess) inquirySuccess.hidden = false;
        });
    }

    /* Hero slider */
    var slider = document.getElementById("heroSlider");
    if (!slider) return;

    var slides = slider.querySelectorAll(".slide");
    var dotsWrap = document.getElementById("sliderDots");
    if (slides.length === 0) return;

    var index = 0;
    var timer = null;
    var delay = 6000;

    function show(i) {
        index = (i + slides.length) % slides.length;
        slides.forEach(function (s, j) {
            s.classList.toggle("is-active", j === index);
        });
        if (dotsWrap) {
            var dots = dotsWrap.querySelectorAll("button");
            dots.forEach(function (d, j) {
                d.setAttribute("aria-selected", j === index ? "true" : "false");
            });
        }
    }

    function next() {
        show(index + 1);
    }

    function prev() {
        show(index - 1);
    }

    function startAuto() {
        stopAuto();
        timer = setInterval(next, delay);
    }

    function stopAuto() {
        if (timer) clearInterval(timer);
        timer = null;
    }

    if (dotsWrap) {
        slides.forEach(function (_, j) {
            var b = document.createElement("button");
            b.type = "button";
            b.setAttribute("aria-label", "Go to slide " + (j + 1));
            b.addEventListener("click", function () {
                show(j);
                startAuto();
            });
            dotsWrap.appendChild(b);
        });
    }

    slider.querySelectorAll(".slider-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
            if (btn.getAttribute("data-dir") === "prev") prev();
            else next();
            startAuto();
        });
    });

    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);

    show(0);
    startAuto();
})();
