/* =========================================================
   CAMPUSCONNECT
   GLOBAL JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

    const menuBtn = document.getElementById("mobileMenuBtn");
    const nav = document.querySelector(".main-nav");

    if (menuBtn && nav) {

        menuBtn.addEventListener("click", () => {

            nav.classList.toggle("mobile-active");

            const icon = menuBtn.querySelector("i");

            if (icon) {

                if (nav.classList.contains("mobile-active")) {
                    icon.classList.remove("fa-bars");
                    icon.classList.add("fa-xmark");
                } else {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            }

        });


        /* Close menu when clicking a link */

        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("mobile-active");

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });

    }


    /* =====================================================
       HEADER SCROLL EFFECT
    ===================================================== */

    const header = document.querySelector(".site-header");

    if (header) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 20) {
                header.classList.add("header-scrolled");
            } else {
                header.classList.remove("header-scrolled");
            }

        });

    }


    /* =====================================================
       LOGIN STATE
    ===================================================== */

    const loggedInUser =
        JSON.parse(localStorage.getItem("campusConnectUser"));


    /* =====================================================
       PUBLIC PAGE HEADER
       LOGIN → DASHBOARD
    ===================================================== */

    if (loggedInUser) {

        const headerActions =
            document.querySelector(".header-actions");

        if (headerActions) {

            /*
             * Find existing Login button
             */

            const loginButton =
                headerActions.querySelector(
                    'a[href="login.html"]'
                );

            /*
             * Remove Login button
             */

            if (loginButton) {
                loginButton.remove();
            }


            /*
             * Find Get Started button
             */

            const getStartedButton =
                headerActions.querySelector(
                    'a[href="register.html"]'
                );

            if (getStartedButton) {
                getStartedButton.remove();
            }


            /*
             * Create Dashboard button
             */

            const dashboardButton =
                document.createElement("a");

            dashboardButton.href = "dashboard.html";
            dashboardButton.className =
                "btn btn-primary logged-user-btn";

            dashboardButton.innerHTML = `
                <i class="fa-solid fa-gauge-high"></i>
                Dashboard
            `;

            headerActions.appendChild(
                dashboardButton
            );

        }

    }


    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    const yearElements =
        document.querySelectorAll("[data-current-year]");

    yearElements.forEach(element => {

        element.textContent =
            new Date().getFullYear();

    });

});
