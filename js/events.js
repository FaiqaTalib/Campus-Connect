/* =========================================================
   CAMPUSCONNECT - EVENTS JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const searchInput = document.getElementById("eventSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const dateFilter = document.getElementById("dateFilter");
    const resetButton = document.getElementById("resetFilters");

    const eventsGrid = document.getElementById("eventsGrid");
    const eventCount = document.getElementById("eventCount");
    const eventsEmpty = document.getElementById("eventsEmpty");
    const emptyResetBtn = document.getElementById("emptyResetBtn");

    const eventCards = document.querySelectorAll(".event-card");


    /* =====================================================
       LOCAL STORAGE
    ===================================================== */

    let savedEvents =
        JSON.parse(localStorage.getItem("campusConnectSavedEvents")) || [];

    let registeredEvents =
        JSON.parse(localStorage.getItem("campusConnectRegisteredEvents")) || [];


    /* =====================================================
       SAVE DATA
    ===================================================== */

    function saveData() {

        localStorage.setItem(
            "campusConnectSavedEvents",
            JSON.stringify(savedEvents)
        );

        localStorage.setItem(
            "campusConnectRegisteredEvents",
            JSON.stringify(registeredEvents)
        );

    }


    /* =====================================================
       EVENT ID
    ===================================================== */

    function getEventId(card) {

        return (
            card.dataset.title ||
            card.querySelector("h3")?.textContent.trim()
        );

    }


    /* =====================================================
       CREATE EVENT ACTION BUTTONS
    ===================================================== */

    function createEventButtons(card) {

        const eventContent =
            card.querySelector(".event-content");

        if (!eventContent) return;

        if (eventContent.querySelector(".event-actions")) {
            return;
        }

        const eventId = getEventId(card);

        const actions = document.createElement("div");

        actions.className = "event-actions";

        const isSaved =
            savedEvents.includes(eventId);

        const isRegistered =
            registeredEvents.includes(eventId);


        actions.innerHTML = `

            <button
                type="button"
                class="event-save-btn ${isSaved ? "saved" : ""}"
                data-event="${escapeHTML(eventId)}">

                <i class="fa-${isSaved ? "solid" : "regular"} fa-bookmark"></i>

                <span>
                    ${isSaved ? "Saved" : "Save"}
                </span>

            </button>


            <button
                type="button"
                class="event-register-btn ${isRegistered ? "registered" : ""}"
                data-event="${escapeHTML(eventId)}">

                <i class="fa-solid fa-calendar-check"></i>

                <span>
                    ${isRegistered ? "Registered" : "Register"}
                </span>

            </button>

        `;

        eventContent.appendChild(actions);


        /* SAVE BUTTON */

        const saveBtn =
            actions.querySelector(".event-save-btn");

        saveBtn.addEventListener("click", () => {

            toggleSaveEvent(card, saveBtn);

        });


        /* REGISTER BUTTON */

        const registerBtn =
            actions.querySelector(".event-register-btn");

        registerBtn.addEventListener("click", () => {

            toggleRegisterEvent(card, registerBtn);

        });

    }


    /* =====================================================
       SAVE EVENT
    ===================================================== */

    function toggleSaveEvent(card, button) {

        const eventId = getEventId(card);

        const index =
            savedEvents.indexOf(eventId);


        if (index === -1) {

            savedEvents.push(eventId);

            button.classList.add("saved");

            button.innerHTML = `
                <i class="fa-solid fa-bookmark"></i>
                <span>Saved</span>
            `;

            showToast(
                "Event saved successfully ✓",
                "success"
            );

        } else {

            savedEvents.splice(index, 1);

            button.classList.remove("saved");

            button.innerHTML = `
                <i class="fa-regular fa-bookmark"></i>
                <span>Save</span>
            `;

            showToast(
                "Event removed from saved events",
                "info"
            );

        }

        saveData();

    }


    /* =====================================================
       REGISTER EVENT
    ===================================================== */

    function toggleRegisterEvent(card, button) {

        const eventId = getEventId(card);

        const index =
            registeredEvents.indexOf(eventId);


        if (index === -1) {

            registeredEvents.push(eventId);

            button.classList.add("registered");

            button.innerHTML = `
                <i class="fa-solid fa-circle-check"></i>
                <span>Registered</span>
            `;

            showToast(
                "Registration successful ✓",
                "success"
            );

        } else {

            registeredEvents.splice(index, 1);

            button.classList.remove("registered");

            button.innerHTML = `
                <i class="fa-solid fa-calendar-check"></i>
                <span>Register</span>
            `;

            showToast(
                "Registration cancelled",
                "info"
            );

        }

        saveData();

    }


    /* =====================================================
       FILTER EVENTS
    ===================================================== */

    function filterEvents() {

        const searchValue =
            searchInput
                ? searchInput.value.trim().toLowerCase()
                : "";

        const categoryValue =
            categoryFilter
                ? categoryFilter.value
                : "all";

        const dateValue =
            dateFilter
                ? dateFilter.value
                : "all";


        let visibleCount = 0;


        eventCards.forEach(card => {

            const title =
                (card.dataset.title || "").toLowerCase();

            const category =
                (card.dataset.category || "").toLowerCase();

            const eventDate =
                card.dataset.date || "";


            /* SEARCH */

            const matchesSearch =
                !searchValue ||
                title.includes(searchValue) ||
                card.textContent
                    .toLowerCase()
                    .includes(searchValue);


            /* CATEGORY */

            const matchesCategory =
                categoryValue === "all" ||
                category === categoryValue;


            /* DATE */

            const matchesDate =
                checkDateFilter(
                    eventDate,
                    dateValue
                );


            const show =
                matchesSearch &&
                matchesCategory &&
                matchesDate;


            card.style.display =
                show ? "" : "none";


            if (show) {
                visibleCount++;
            }

        });


        updateEventCount(visibleCount);


        if (eventsEmpty) {

            eventsEmpty.hidden =
                visibleCount !== 0;

        }

    }


    /* =====================================================
       DATE FILTER
    ===================================================== */

    function checkDateFilter(dateString, filter) {

        if (filter === "all") {
            return true;
        }

        if (!dateString) {
            return false;
        }

        const eventDate =
            new Date(dateString);

        const today =
            new Date();

        today.setHours(0, 0, 0, 0);


        if (filter === "upcoming") {

            return eventDate >= today;

        }


        if (filter === "this-month") {

            return (
                eventDate.getMonth() === today.getMonth() &&
                eventDate.getFullYear() === today.getFullYear()
            );

        }


        if (filter === "next-month") {

            const nextMonth =
                new Date(
                    today.getFullYear(),
                    today.getMonth() + 1,
                    1
                );

            return (
                eventDate.getMonth() === nextMonth.getMonth() &&
                eventDate.getFullYear() === nextMonth.getFullYear()
            );

        }


        return true;

    }


    /* =====================================================
       EVENT COUNT
    ===================================================== */

    function updateEventCount(count) {

        if (!eventCount) {
            return;
        }

        eventCount.innerHTML = `

            <strong>${count}</strong>

            ${count === 1 ? "Event" : "Events"}

        `;

    }


    /* =====================================================
       RESET FILTERS
    ===================================================== */

    function resetFilters() {

        if (searchInput) {
            searchInput.value = "";
        }

        if (categoryFilter) {
            categoryFilter.value = "all";
        }

        if (dateFilter) {
            dateFilter.value = "all";
        }

        filterEvents();

    }


    if (resetButton) {

        resetButton.addEventListener(
            "click",
            resetFilters
        );

    }


    if (emptyResetBtn) {

        emptyResetBtn.addEventListener(
            "click",
            resetFilters
        );

    }


    /* =====================================================
       SEARCH
    ===================================================== */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterEvents
        );

    }


    /* =====================================================
       CATEGORY
    ===================================================== */

    if (categoryFilter) {

        categoryFilter.addEventListener(
            "change",
            filterEvents
        );

    }


    /* =====================================================
       DATE
    ===================================================== */

    if (dateFilter) {

        dateFilter.addEventListener(
            "change",
            filterEvents
        );

    }


    /* =====================================================
       TOAST
    ===================================================== */

    function showToast(message, type = "success") {

        const oldToast =
            document.querySelector(".event-toast");

        if (oldToast) {
            oldToast.remove();
        }


        const toast =
            document.createElement("div");

        toast.className =
            `event-toast ${type}`;


        toast.innerHTML = `

            <div class="event-toast-icon">

                <i class="fa-solid ${
                    type === "success"
                        ? "fa-circle-check"
                        : "fa-circle-info"
                }"></i>

            </div>

            <span>
                ${escapeHTML(message)}
            </span>

        `;


        document.body.appendChild(toast);


        setTimeout(() => {

            toast.classList.add("show");

        }, 50);


        setTimeout(() => {

            toast.classList.remove("show");

            setTimeout(() => {

                toast.remove();

            }, 300);

        }, 3000);

    }


    /* =====================================================
       ESCAPE HTML
    ===================================================== */

    function escapeHTML(value) {

        return String(value)

            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }


    /* =====================================================
       INITIALIZE BUTTONS
    ===================================================== */

    eventCards.forEach(card => {

        createEventButtons(card);

    });


    /* =====================================================
       INITIAL FILTER
    ===================================================== */

    filterEvents();

});

