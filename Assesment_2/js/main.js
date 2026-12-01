
// Travel NZ JavaScript

document.addEventListener("DOMContentLoaded", function() {


    // 1. Highlight the current page in the navigation

    let currentFile = window.location.pathname.split("/").pop();

    if (currentFile == "") {
        currentFile = "index.html";
    }

    let pageKey = currentFile.replace(".html", "");

    if (pageKey == "index") {
        pageKey = "home";
    }

    let navLinks = document.querySelectorAll(".nav-list a[data-page]");

    for (let i = 0; i < navLinks.length; i++) {

        if (navLinks[i].getAttribute("data-page") == pageKey) {
            navLinks[i].setAttribute("aria-current", "page");
        }

    }


    // 2. Mobile navigation menu

    let menuButton = document.querySelector(".menu-toggle");
    let nav = document.querySelector("#primary-nav");

    if (menuButton && nav) {

        menuButton.addEventListener("click", function() {

            let isOpen = menuButton.getAttribute("aria-expanded");

            if (isOpen == "true") {

                menuButton.setAttribute("aria-expanded", "false");
                nav.classList.remove("is-open");

            } else {

                menuButton.setAttribute("aria-expanded", "true");
                nav.classList.add("is-open");

            }

            let menuLabel = menuButton.querySelector(".menu-label");

            if (menuLabel) {

                if (menuButton.getAttribute("aria-expanded") == "true") {
                    menuLabel.textContent = "Close";
                } else {
                    menuLabel.textContent = "Menu";
                }

            }

        });


        // Close the menu after clicking a navigation link

        let navItems = nav.querySelectorAll("a");

        for (let i = 0; i < navItems.length; i++) {

            navItems[i].addEventListener("click", function() {

                nav.classList.remove("is-open");
                menuButton.setAttribute("aria-expanded", "false");

                let menuLabel = menuButton.querySelector(".menu-label");

                if (menuLabel) {
                    menuLabel.textContent = "Menu";
                }

            });

        }


        // Close the menu when the screen becomes larger

        window.addEventListener("resize", function() {

            if (window.innerWidth > 900) {

                nav.classList.remove("is-open");
                menuButton.setAttribute("aria-expanded", "false");

                let menuLabel = menuButton.querySelector(".menu-label");

                if (menuLabel) {
                    menuLabel.textContent = "Menu";
                }

            }

        });

    }


    // 3. Bootstrap Home Page Carousel

    let homeCarousel = document.querySelector("#homeCarousel");

    if (homeCarousel && typeof bootstrap !== "undefined") {

        let carousel = bootstrap.Carousel.getOrCreateInstance(
            homeCarousel,
            {
                interval: 3000,
                pause: "hover"
            }
        );

        carousel.cycle();

    }


    // 4. Tour Category Filter

    let filterButtons = document.querySelectorAll("[data-filter]");
    let tourCards = document.querySelectorAll(".tour-card[data-category]");
    let filterStatus = document.querySelector("#filter-status");

    if (filterButtons.length > 0 && tourCards.length > 0) {

        for (let i = 0; i < filterButtons.length; i++) {

            filterButtons[i].addEventListener("click", function() {

                let category = filterButtons[i].getAttribute("data-filter");
                let visibleCount = 0;


                // Highlight the selected filter button

                for (let j = 0; j < filterButtons.length; j++) {

                    if (filterButtons[j] == filterButtons[i]) {
                        filterButtons[j].setAttribute("aria-pressed", "true");
                    } else {
                        filterButtons[j].setAttribute("aria-pressed", "false");
                    }

                }


                // Show tours that match the selected category

                for (let j = 0; j < tourCards.length; j++) {

                    let tourCategory = tourCards[j].getAttribute("data-category");

                    if (category == "all" || category == tourCategory) {

                        tourCards[j].hidden = false;
                        visibleCount++;

                    } else {

                        tourCards[j].hidden = true;

                    }

                }


                // Update the filter message

                if (filterStatus) {

                    if (category == "all") {
                        filterStatus.textContent = "Showing " + visibleCount + " tours.";
                    } else {
                        filterStatus.textContent = "Showing " + visibleCount + " " + category + " tours.";
                    }

                }

            });

        }

    }


    // 5. Contact Form

    let contactForm = document.querySelector("#contact-form");

    if (contactForm) {

        let tourSelect = document.querySelector("#tour-interest");


        // Select a tour from the URL if a visitor came from a tour link

        let urlParams = new URLSearchParams(window.location.search);
        let selectedTour = urlParams.get("tour");

        if (selectedTour && tourSelect) {

            for (let i = 0; i < tourSelect.options.length; i++) {

                if (tourSelect.options[i].text.toLowerCase() == selectedTour.toLowerCase()) {
                    tourSelect.selectedIndex = i;
                }

            }

        }


        // Check the contact form when it is submitted

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            let feedback = document.querySelector("#form-feedback");

            if (contactForm.checkValidity()) {

                if (feedback) {
                    feedback.textContent = "Thank you! Your form passed the browser checks. This demo does not send your enquiry to a server.";
                }

                contactForm.reset();

            } else {

                contactForm.reportValidity();

            }

        });

    }


    // 6. Back to Top Button

    let backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", function() {

            if (window.scrollY > 450) {
                backToTop.classList.add("is-visible");
            } else {
                backToTop.classList.remove("is-visible");
            }

        });


        backToTop.addEventListener("click", function() {
            window.scrollTo(0, 0);
        });

    }


    // 7. Display the current year in the footer

    let yearElements = document.querySelectorAll(".current-year");

    for (let i = 0; i < yearElements.length; i++) {
        yearElements[i].textContent = new Date().getFullYear();
    }

});
