/* =========================================================
   CAMPUSCONNECT
   HOME PAGE JAVASCRIPT
   Premium Interactions
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       01. MOBILE NAVIGATION
    ===================================================== */

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.querySelector(".main-nav");

    if (mobileMenuBtn && mainNav) {

        mobileMenuBtn.addEventListener("click", () => {

            mainNav.classList.toggle("mobile-active");

            const icon = mobileMenuBtn.querySelector("i");

            if (mainNav.classList.contains("mobile-active")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        });


        /* Close menu after clicking a link */

        const navLinks = mainNav.querySelectorAll("a");

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("mobile-active");

                const icon = mobileMenuBtn.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });

    }


    /* =====================================================
       02. SCROLL REVEAL ANIMATION
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".feature-card, .event-card, .about-preview, .cta-content"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, obs) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        obs.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {

            element.classList.add("scroll-reveal");

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

    }


    /* =====================================================
       03. SMOOTH SCROLL
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =====================================================
       04. HERO PARALLAX EFFECT
    ===================================================== */

    const heroImage = document.querySelector(".hero-image-wrapper");

    if (heroImage && window.matchMedia("(min-width: 901px)").matches) {

        window.addEventListener(
            "mousemove",
            event => {

                const x = (window.innerWidth / 2 - event.clientX) / 80;
                const y = (window.innerHeight / 2 - event.clientY) / 100;

                heroImage.style.transform =
                    `rotate(${1.5 + x * 0.08}deg)
                     translate(${x * 0.15}px, ${y * 0.15}px)`;

            },
            { passive: true }
        );

    }


    /* =====================================================
       05. CURRENT YEAR
    ===================================================== */

    const yearElements = document.querySelectorAll(
        ".footer-bottom"
    );

    yearElements.forEach(element => {

        element.innerHTML = element.innerHTML.replace(
            /\b2026\b/g,
            new Date().getFullYear()
        );

    });


    /* =====================================================
       06. IMAGE FALLBACK
    ===================================================== */

    const images = document.querySelectorAll("img");

    images.forEach(image => {

        image.addEventListener("error", () => {

            image.style.opacity = "0.35";

            image.style.objectFit = "cover";

        });

    });


    /* =====================================================
       07. BUTTON CLICK FEEDBACK
    ===================================================== */

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener("mousedown", () => {

            button.style.transform = "scale(0.97)";

        });

        button.addEventListener("mouseup", () => {

            button.style.transform = "";

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "";

        });

    });


    /* =====================================================
       08. CONSOLE MESSAGE
    ===================================================== */

    console.log(
        "%cCampusConnect",
        "font-size: 22px; font-weight: 800;"
    );

    console.log(
        "%cHome Page loaded successfully.",
        "font-size: 13px;"
    );

});
