/* =========================================================
   CAMPUSCONNECT - ABOUT PAGE JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("CampusConnect About JS loaded successfully.");


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".story-content, .story-visual, .about-stat, .mission-card, .value-card, .journey-item, .about-cta-inner"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("reveal-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach((element) => {

            element.classList.add("reveal-element");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach((element) => {

            element.classList.add("reveal-visible");

        });

    }


    /* =====================================================
       STAT COUNTER
    ===================================================== */

    const stats = document.querySelectorAll(".about-stat strong");

    const animateCounter = (element) => {

        const originalText = element.textContent.trim();

        const match = originalText.match(/^([\d,.]+)(.*)$/);

        if (!match) return;

        const number = parseFloat(
            match[1].replace(/,/g, "")
        );

        const suffix = match[2];

        if (isNaN(number)) return;

        let current = 0;

        const duration = 1200;

        const startTime = performance.now();


        const updateCounter = (currentTime) => {

            const elapsed = currentTime - startTime;

            const progress = Math.min(
                elapsed / duration,
                1
            );

            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            current = Math.floor(
                number * easedProgress
            );

            element.textContent =
                current.toLocaleString() + suffix;


            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                element.textContent =
                    number.toLocaleString() + suffix;

            }

        };

        requestAnimationFrame(updateCounter);

    };


    if ("IntersectionObserver" in window) {

        const statsObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        stats.forEach((stat, index) => {

                            setTimeout(() => {

                                animateCounter(stat);

                            }, index * 150);

                        });

                        observer.disconnect();

                    }

                });

            },
            {
                threshold: 0.4
            }
        );

        const statsSection =
            document.querySelector(".about-stats");

        if (statsSection) {

            statsObserver.observe(statsSection);

        }

    }


    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId =
                link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target =
                document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

});