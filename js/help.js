/* =========================================================
   CAMPUSCONNECT - HELP CENTER
   FAQ + Search + Popular Searches + Smooth Navigation
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ====================================================== */

    const faqQuestions =
        document.querySelectorAll(".faq-question");

    const faqItems =
        document.querySelectorAll(".faq-item");

    const helpSearch =
        document.getElementById("helpSearch");

    const helpSearchForm =
        document.getElementById("helpSearchForm");

    const popularTags =
        document.querySelectorAll(".popular-tag");


    /* =====================================================
       FAQ ACCORDION
    ====================================================== */

    faqQuestions.forEach((question) => {

        question.addEventListener("click", () => {

            const currentItem =
                question.closest(".faq-item");

            if (!currentItem) return;

            const isAlreadyActive =
                currentItem.classList.contains("active");


            // Close all FAQ items
            faqItems.forEach((item) => {
                item.classList.remove("active");
            });


            // Open clicked item
            if (!isAlreadyActive) {
                currentItem.classList.add("active");
            }

        });

    });


    /* =====================================================
       HELP SEARCH
    ====================================================== */

    if (helpSearchForm && helpSearch) {

        helpSearchForm.addEventListener("submit", (event) => {

            event.preventDefault();


            const searchValue =
                helpSearch.value.trim().toLowerCase();


            /* Empty Search */

            if (!searchValue) {

                helpSearch.focus();

                return;

            }


            let foundItem = null;


            /* Search FAQ */

            faqItems.forEach((item) => {

                const question =
                    item.querySelector(".faq-question");

                const answer =
                    item.querySelector(".faq-answer");


                const questionText =
                    question
                        ? question.textContent.toLowerCase()
                        : "";


                const answerText =
                    answer
                        ? answer.textContent.toLowerCase()
                        : "";


                const searchableText =
                    `${questionText} ${answerText}`;


                if (
                    !foundItem &&
                    searchableText.includes(searchValue)
                ) {

                    foundItem = item;

                }

            });


            /* Search Result */

            if (foundItem) {

                // Close all FAQ items
                faqItems.forEach((item) => {
                    item.classList.remove("active");
                });


                // Open matching FAQ
                foundItem.classList.add("active");


                // Scroll to result
                setTimeout(() => {

                    foundItem.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                }, 100);


            } else {

                showHelpMessage(
                    "No matching help article was found. Please try another search."
                );

            }

        });

    }


    /* =====================================================
       POPULAR SEARCH TAGS
    ====================================================== */

    popularTags.forEach((tag) => {

        tag.addEventListener("click", () => {

            const searchValue =
                tag.dataset.search || "";


            if (!helpSearch) return;


            helpSearch.value =
                searchValue;


            helpSearch.focus();


            /*
                Submit search automatically
            */

            if (helpSearchForm) {

                helpSearchForm.dispatchEvent(
                    new Event("submit", {
                        bubbles: true,
                        cancelable: true
                    })
                );

            }

        });

    });


    /* =====================================================
       CATEGORY LINKS
    ====================================================== */

    const categoryLinks =
        document.querySelectorAll(".help-category-card");


    categoryLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId =
                link.getAttribute("href");


            if (
                !targetId ||
                !targetId.startsWith("#")
            ) {
                return;
            }


            const target =
                document.querySelector(targetId);


            if (!target) return;


            event.preventDefault();


            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });


            /*
                If category points to FAQ,
                automatically open it.
            */

            const faqItem =
                target.closest(".faq-item");


            if (faqItem) {

                faqItems.forEach((item) => {
                    item.classList.remove("active");
                });


                faqItem.classList.add("active");

            }

        });

    });


    /* =====================================================
       SEARCH INPUT - CLEAR ON ESC
    ====================================================== */

    if (helpSearch) {

        helpSearch.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {

                helpSearch.value = "";

                helpSearch.blur();

            }

        });

    }


    /* =====================================================
       FAQ KEYBOARD ACCESSIBILITY
    ====================================================== */

    faqQuestions.forEach((question) => {

        question.addEventListener("keydown", (event) => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                question.click();

            }

        });

    });


    /* =====================================================
       SUPPORT MESSAGE
    ====================================================== */

    function showHelpMessage(message) {

        /*
            Use custom notification if available.
            Otherwise fallback to alert.
        */

        const existingMessage =
            document.querySelector(".help-search-message");


        if (existingMessage) {
            existingMessage.remove();
        }


        const messageBox =
            document.createElement("div");


        messageBox.className =
            "help-search-message";


        messageBox.innerHTML = `
            <i class="fa-solid fa-circle-info"></i>
            <span>${message}</span>
        `;


        if (helpSearchForm) {

            helpSearchForm.insertAdjacentElement(
                "afterend",
                messageBox
            );

        }


        setTimeout(() => {

            messageBox.classList.add("show");

        }, 50);


        setTimeout(() => {

            messageBox.classList.remove("show");

            setTimeout(() => {

                messageBox.remove();

            }, 300);

        }, 3500);

    }


    /* =====================================================
       REMOVE SEARCH MESSAGE WHEN USER TYPES
    ====================================================== */

    if (helpSearch) {

        helpSearch.addEventListener("input", () => {

            const message =
                document.querySelector(".help-search-message");


            if (message) {
                message.remove();
            }

        });

    }


    /* =====================================================
       ACTIVE FAQ URL HASH
       Example:
       help.html#account
    ====================================================== */

    function openHashFAQ() {

        const hash =
            window.location.hash;


        if (!hash) return;


        const target =
            document.querySelector(hash);


        if (!target) return;


        const faqItem =
            target.classList.contains("faq-item")
                ? target
                : target.closest(".faq-item");


        if (!faqItem) return;


        faqItems.forEach((item) => {
            item.classList.remove("active");
        });


        faqItem.classList.add("active");


        setTimeout(() => {

            faqItem.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 300);

    }


    openHashFAQ();


    /* =====================================================
       HANDLE HASH CHANGE
    ====================================================== */

    window.addEventListener("hashchange", () => {

        openHashFAQ();

    });


    /* =====================================================
       LOG PAGE READY
    ====================================================== */

    console.log(
        "CampusConnect Help Center loaded successfully."
    );

});
