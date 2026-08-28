/* =========================================================
   CAMPUSCONNECT — GALLERY JAVASCRIPT
   Premium • Modern • Responsive
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const galleryGrid = document.getElementById("galleryGrid");
    const galleryItems = Array.from(
        document.querySelectorAll(".gallery-item")
    );

    const filterButtons = document.querySelectorAll(".gallery-filter");
    const galleryCount = document.getElementById("galleryCount");

    // Lightbox
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCategory = document.getElementById("lightboxCategory");

    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    // Mobile menu
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mainNav = document.querySelector(".main-nav");


    /* =====================================================
       GALLERY STATE
    ===================================================== */

    let currentFilter = "all";
    let visibleItems = [...galleryItems];
    let currentIndex = 0;


    /* =====================================================
       UPDATE GALLERY COUNT
    ===================================================== */

    function updateGalleryCount() {

        const count = visibleItems.length;

        if (!galleryCount) return;

        galleryCount.textContent =
            `${count} ${count === 1 ? "Moment" : "Moments"}`;
    }


    /* =====================================================
       FILTER GALLERY
    ===================================================== */

    function filterGallery(category) {

        currentFilter = category;

        visibleItems = [];

        galleryItems.forEach((item) => {

            const itemCategory =
                item.dataset.category?.toLowerCase() || "";

            const shouldShow =
                category === "all" ||
                itemCategory === category;

            if (shouldShow) {

                item.style.display = "";

                visibleItems.push(item);

                // Small animation
                item.classList.remove("gallery-hidden");

                requestAnimationFrame(() => {
                    item.classList.add("gallery-visible");
                });

            } else {

                item.classList.remove("gallery-visible");
                item.classList.add("gallery-hidden");

                setTimeout(() => {

                    if (
                        item.classList.contains("gallery-hidden")
                    ) {
                        item.style.display = "none";
                    }

                }, 200);
            }
        });

        updateGalleryCount();
    }


    /* =====================================================
       FILTER BUTTONS
    ===================================================== */

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const filter =
                button.dataset.filter || "all";

            // Remove active class
            filterButtons.forEach((btn) => {
                btn.classList.remove("active");
            });

            // Add active class
            button.classList.add("active");

            filterGallery(filter);
        });

    });


    /* =====================================================
       GET IMAGE DATA
    ===================================================== */

    function getGalleryData(item) {

        const viewButton =
            item.querySelector(".gallery-view");

        const image =
            viewButton?.dataset.image ||
            item.querySelector("img")?.src ||
            "";

        const title =
            viewButton?.dataset.title ||
            item.querySelector("h3")?.textContent.trim() ||
            "Gallery Image";

        const category =
            item.dataset.category || "Campus Event";

        return {
            image,
            title,
            category
        };
    }


    /* =====================================================
       OPEN LIGHTBOX
    ===================================================== */

    function openLightbox(index) {

        if (!lightbox || visibleItems.length === 0) {
            return;
        }

        // Safety
        if (index < 0) {
            index = visibleItems.length - 1;
        }

        if (index >= visibleItems.length) {
            index = 0;
        }

        currentIndex = index;

        const item = visibleItems[currentIndex];

        if (!item) return;

        const data = getGalleryData(item);

        // Update image
        lightboxImage.src = data.image;
        lightboxImage.alt = data.title;

        // Update title
        lightboxTitle.textContent = data.title;

        // Format category
        lightboxCategory.textContent =
            formatCategory(data.category);

        // Open
        lightbox.classList.add("active");

        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );

        // Prevent page scrolling
        document.body.style.overflow = "hidden";

        // Focus close button
        setTimeout(() => {
            lightboxClose?.focus();
        }, 50);
    }


    /* =====================================================
       FORMAT CATEGORY
    ===================================================== */

    function formatCategory(category) {

        if (!category) {
            return "Campus Event";
        }

        return category
            .charAt(0)
            .toUpperCase() +
            category.slice(1);
    }


    /* =====================================================
       CLOSE LIGHTBOX
    ===================================================== */

    function closeLightbox() {

        if (!lightbox) return;

        lightbox.classList.remove("active");

        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.style.overflow = "";

        // Clear image after transition
        setTimeout(() => {

            if (!lightbox.classList.contains("active")) {
                lightboxImage.src = "";
            }

        }, 250);
    }


    /* =====================================================
       NEXT IMAGE
    ===================================================== */

    function showNextImage() {

        if (visibleItems.length === 0) return;

        currentIndex =
            (currentIndex + 1) %
            visibleItems.length;

        openLightbox(currentIndex);
    }


    /* =====================================================
       PREVIOUS IMAGE
    ===================================================== */

    function showPreviousImage() {

        if (visibleItems.length === 0) return;

        currentIndex =
            (currentIndex - 1 +
                visibleItems.length) %
            visibleItems.length;

        openLightbox(currentIndex);
    }


    /* =====================================================
       GALLERY VIEW BUTTONS
    ===================================================== */

    galleryItems.forEach((item) => {

        const viewButton =
            item.querySelector(".gallery-view");

        if (!viewButton) return;

        viewButton.addEventListener("click", (event) => {

            event.preventDefault();
            event.stopPropagation();

            const index =
                visibleItems.indexOf(item);

            if (index !== -1) {
                openLightbox(index);
            }
        });

    });


    /* =====================================================
       IMAGE CLICK
    ===================================================== */

    galleryItems.forEach((item) => {

        const image =
            item.querySelector("img");

        if (!image) return;

        image.addEventListener("click", () => {

            const index =
                visibleItems.indexOf(item);

            if (index !== -1) {
                openLightbox(index);
            }

        });

    });


    /* =====================================================
       LIGHTBOX CLOSE
    ===================================================== */

    lightboxClose?.addEventListener(
        "click",
        closeLightbox
    );


    /* =====================================================
       LIGHTBOX NEXT
    ===================================================== */

    lightboxNext?.addEventListener(
        "click",
        showNextImage
    );


    /* =====================================================
       LIGHTBOX PREVIOUS
    ===================================================== */

    lightboxPrev?.addEventListener(
        "click",
        showPreviousImage
    );


    /* =====================================================
       CLICK OUTSIDE LIGHTBOX
    ===================================================== */

    lightbox?.addEventListener("click", (event) => {

        // Only close when clicking the lightbox itself
        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    /* =====================================================
       KEYBOARD CONTROLS
    ===================================================== */

    document.addEventListener("keydown", (event) => {

        if (
            !lightbox ||
            !lightbox.classList.contains("active")
        ) {
            return;
        }

        switch (event.key) {

            case "Escape":
                closeLightbox();
                break;

            case "ArrowRight":
                showNextImage();
                break;

            case "ArrowLeft":
                showPreviousImage();
                break;
        }

    });


    /* =====================================================
       TOUCH / SWIPE SUPPORT
    ===================================================== */

    let touchStartX = 0;
    let touchEndX = 0;

    lightbox?.addEventListener(
        "touchstart",
        (event) => {

            touchStartX =
                event.changedTouches[0].screenX;

        },
        { passive: true }
    );


    lightbox?.addEventListener(
        "touchend",
        (event) => {

            touchEndX =
                event.changedTouches[0].screenX;

            handleSwipe();

        },
        { passive: true }
    );


    function handleSwipe() {

        const swipeDistance =
            touchEndX - touchStartX;

        // Minimum swipe distance
        if (Math.abs(swipeDistance) < 50) {
            return;
        }

        if (swipeDistance < 0) {
            showNextImage();
        } else {
            showPreviousImage();
        }
    }


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    if (mobileMenuBtn && mainNav) {

        mobileMenuBtn.addEventListener(
            "click",
            () => {

                mainNav.classList.toggle("active");

                const isOpen =
                    mainNav.classList.contains("active");

                mobileMenuBtn.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

                // Change icon
                const icon =
                    mobileMenuBtn.querySelector("i");

                if (icon) {

                    if (isOpen) {

                        icon.classList.remove(
                            "fa-bars"
                        );

                        icon.classList.add(
                            "fa-xmark"
                        );

                    } else {

                        icon.classList.remove(
                            "fa-xmark"
                        );

                        icon.classList.add(
                            "fa-bars"
                        );
                    }
                }

            }
        );


        /* Close mobile menu after navigation */

        mainNav.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("active");

                const icon =
                    mobileMenuBtn.querySelector("i");

                if (icon) {

                    icon.classList.remove(
                        "fa-xmark"
                    );

                    icon.classList.add(
                        "fa-bars"
                    );
                }

                mobileMenuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    /* =====================================================
       ESCAPE MOBILE MENU
    ===================================================== */

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            mainNav?.classList.contains("active")
        ) {

            mainNav.classList.remove("active");

            const icon =
                mobileMenuBtn?.querySelector("i");

            if (icon) {

                icon.classList.remove(
                    "fa-xmark"
                );

                icon.classList.add(
                    "fa-bars"
                );
            }

            mobileMenuBtn?.setAttribute(
                "aria-expanded",
                "false"
            );
        }

    });


    /* =====================================================
       IMAGE ERROR HANDLING
    ===================================================== */

    galleryItems.forEach((item) => {

        const image =
            item.querySelector("img");

        if (!image) return;

        image.addEventListener("error", () => {

            item.classList.add("image-error");

            const viewButton =
                item.querySelector(".gallery-view");

            if (viewButton) {
                viewButton.disabled = true;
            }

        });

    });


    /* =====================================================
       INITIALIZE GALLERY
    ===================================================== */

    filterGallery("all");


    /* =====================================================
       INITIALIZE MOBILE ACCESSIBILITY
    ===================================================== */

    if (mobileMenuBtn) {

        mobileMenuBtn.setAttribute(
            "aria-expanded",
            "false"
        );
    }


    /* =====================================================
       CONSOLE
    ===================================================== */

    console.log(
        "CampusConnect Gallery initialized successfully."
    );

});
