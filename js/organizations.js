/* =========================================================
   CAMPUSCONNECT - ORGANIZATIONS PAGE
   Search + Category Filter + Empty State + Animations
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // ELEMENTS
    // =====================================================

    const searchInput = document.getElementById("organizationSearch");
    const categoryFilter = document.getElementById("organizationCategory");
    const organizationsGrid = document.getElementById("organizationsGrid");
    const organizationsEmpty = document.getElementById("organizationsEmpty");

    const organizationCards = Array.from(
        document.querySelectorAll(".organization-card")
    );


    // =====================================================
    // SAFETY CHECK
    // =====================================================

    if (
        !searchInput ||
        !categoryFilter ||
        !organizationsGrid ||
        !organizationsEmpty
    ) {
        return;
    }


    // =====================================================
    // FILTER ORGANIZATIONS
    // =====================================================

    function filterOrganizations() {

        const searchValue = searchInput.value
            .trim()
            .toLowerCase();

        const selectedCategory = categoryFilter.value;

        let visibleCount = 0;


        organizationCards.forEach((card) => {

            const title =
                card.querySelector("h3")?.textContent
                    .toLowerCase() || "";

            const description =
                card.querySelector("p")?.textContent
                    .toLowerCase() || "";

            const category =
                card.dataset.category?.toLowerCase() || "";


            // Search matching

            const matchesSearch =
                title.includes(searchValue) ||
                description.includes(searchValue) ||
                category.includes(searchValue);


            // Category matching

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;


            // Final result

            const shouldShow =
                matchesSearch && matchesCategory;


            if (shouldShow) {

                card.hidden = false;

                visibleCount++;

                // Small animation

                requestAnimationFrame(() => {
                    card.classList.add("organization-visible");
                });

            } else {

                card.hidden = true;

                card.classList.remove("organization-visible");

            }

        });


        // =================================================
        // EMPTY STATE
        // =================================================

        if (visibleCount === 0) {

            organizationsEmpty.hidden = false;

        } else {

            organizationsEmpty.hidden = true;

        }

    }


    // =====================================================
    // SEARCH EVENT
    // =====================================================

    searchInput.addEventListener("input", () => {

        filterOrganizations();

    });


    // =====================================================
    // CATEGORY FILTER EVENT
    // =====================================================

    categoryFilter.addEventListener("change", () => {

        filterOrganizations();

    });


    // =====================================================
    // ENTER KEY
    // =====================================================

    searchInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

            event.preventDefault();

            filterOrganizations();

        }

    });


    // =====================================================
    // ORGANIZATION CARD CLICK EFFECT
    // =====================================================

    organizationCards.forEach((card) => {

        card.addEventListener("click", (event) => {

            // Don't interfere with actual links

            if (event.target.closest("a")) {
                return;
            }

            const link =
                card.querySelector(".organization-link");

            if (link) {
                link.click();
            }

        });

    });


    // =====================================================
    // SMOOTH SCROLL FOR HERO BUTTON
    // =====================================================

    const exploreButton =
        document.querySelector(
            'a[href="#organizations"]'
        );

    if (exploreButton) {

        exploreButton.addEventListener("click", (event) => {

            const target =
                document.getElementById("organizations");

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    }


    // =====================================================
    // REVEAL CARDS WHEN SCROLLING
    // =====================================================

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "organization-visible"
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


        organizationCards.forEach((card) => {

            observer.observe(card);

        });

    } else {

        organizationCards.forEach((card) => {

            card.classList.add(
                "organization-visible"
            );

        });

    }


    // =====================================================
    // INITIAL FILTER
    // =====================================================

    filterOrganizations();


    // =====================================================
    // CONSOLE
    // =====================================================

    console.log(
        "CampusConnect Organizations JS Loaded Successfully."
    );

});
