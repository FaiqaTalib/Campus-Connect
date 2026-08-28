/* =========================================================
   CAMPUSCONNECT - ORGANIZER PAGE
   Backend + MySQL Ready
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       CONFIGURATION
    ===================================================== */

    const API_BASE_URL = "http://localhost:5000/api";


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const createEventButtons = document.querySelectorAll(
        'a[href="login.html"]'
    );

    const dashboardStats = document.querySelectorAll(
        ".dashboard-stat-card strong"
    );

    const organizerHeroStats = document.querySelectorAll(
        ".organizer-stat strong"
    );

    const dashboardEventRows = document.querySelectorAll(
        ".dashboard-event-row"
    );


    /* =====================================================
       GET LOGGED-IN USER
    ===================================================== */

    function getLoggedInUser() {

        try {

            const user = localStorage.getItem("campusConnectUser");

            if (!user) {
                return null;
            }

            return JSON.parse(user);

        } catch (error) {

            console.error(
                "Unable to read logged-in user:",
                error
            );

            return null;
        }
    }


    /* =====================================================
       AUTH CHECK
    ===================================================== */

    function isLoggedIn() {

        return !!getLoggedInUser();

    }


    /* =====================================================
       GET AUTH TOKEN
    ===================================================== */

    function getToken() {

        return (
            localStorage.getItem("campusConnectToken") ||
            localStorage.getItem("token") ||
            ""
        );

    }


    /* =====================================================
       API REQUEST HELPER
    ===================================================== */

    async function apiRequest(
        endpoint,
        options = {}
    ) {

        const token = getToken();

        const headers = {
            "Content-Type": "application/json",
            ...(options.headers || {})
        };


        if (token) {

            headers.Authorization =
                `Bearer ${token}`;

        }


        try {

            const response = await fetch(
                `${API_BASE_URL}${endpoint}`,
                {
                    ...options,
                    headers
                }
            );


            const contentType =
                response.headers.get("content-type");


            let data;


            if (
                contentType &&
                contentType.includes("application/json")
            ) {

                data = await response.json();

            } else {

                data = await response.text();

            }


            if (!response.ok) {

                throw new Error(
                    data?.message ||
                    `Request failed: ${response.status}`
                );

            }


            return data;

        } catch (error) {

            console.error(
                `API Error [${endpoint}]:`,
                error
            );

            throw error;
        }
    }


    /* =====================================================
       LOGIN REDIRECT
    ===================================================== */

    function redirectToLogin() {

        window.location.href = "login.html";

    }


    /* =====================================================
       CREATE EVENT BUTTONS
    ===================================================== */

    createEventButtons.forEach(button => {

        button.addEventListener(
            "click",
            function (event) {

                if (!isLoggedIn()) {

                    event.preventDefault();

                    redirectToLogin();

                    return;
                }

            }
        );

    });


    /* =====================================================
       FORMAT NUMBER
    ===================================================== */

    function formatNumber(number) {

        if (
            number === null ||
            number === undefined ||
            number === ""
        ) {

            return "0";

        }


        const numericValue =
            Number(number);


        if (Number.isNaN(numericValue)) {

            return "0";

        }


        return numericValue.toLocaleString();

    }


    /* =====================================================
       FORMAT DATE
    ===================================================== */

    function formatDate(dateValue) {

        if (!dateValue) {

            return {
                day: "--",
                month: "---"
            };

        }


        const date =
            new Date(dateValue);


        if (Number.isNaN(date.getTime())) {

            return {
                day: "--",
                month: "---"
            };

        }


        return {

            day: String(
                date.getDate()
            ).padStart(2, "0"),

            month:
                date.toLocaleString(
                    "en-US",
                    {
                        month: "short"
                    }
                ).toUpperCase()

        };

    }


    /* =====================================================
       FORMAT TIME
    ===================================================== */

    function formatTime(dateValue) {

        if (!dateValue) {

            return "--:--";

        }


        const date =
            new Date(dateValue);


        if (Number.isNaN(date.getTime())) {

            return "--:--";

        }


        return date.toLocaleTimeString(
            "en-US",
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );

    }


    /* =====================================================
       UPDATE HERO STATS
    ===================================================== */

    function updateHeroStats(stats) {

        if (!stats) {
            return;
        }


        const values = [

            stats.totalEvents ?? 0,

            stats.totalRegistrations ?? 0,

            stats.organizations ?? 0,

            stats.satisfaction ??
                stats.averageRating ??
                0

        ];


        organizerHeroStats.forEach(
            (element, index) => {

                if (!values[index] && values[index] !== 0) {
                    return;
                }


                if (index === 3) {

                    element.textContent =
                        `${values[index]}%`;

                } else {

                    element.textContent =
                        formatNumber(values[index]);

                }

            }
        );

    }


    /* =====================================================
       UPDATE DASHBOARD STATS
    ===================================================== */

    function updateDashboardStats(stats) {

        if (!stats) {
            return;
        }


        const values = [

            stats.totalEvents ?? 0,

            stats.totalRegistrations ?? 0,

            stats.attendanceRate ?? 0,

            stats.averageRating ?? 0

        ];


        dashboardStats.forEach(
            (element, index) => {

                if (
                    values[index] === null ||
                    values[index] === undefined
                ) {

                    return;

                }


                if (index === 2) {

                    element.textContent =
                        `${values[index]}%`;

                } else {

                    element.textContent =
                        formatNumber(values[index]);

                }

            }
        );

    }


    /* =====================================================
       RENDER EVENTS
    ===================================================== */

    function renderEvents(events) {

        const container =
            document.querySelector(
                ".dashboard-events"
            );


        if (!container) {
            return;
        }


        const existingRows =
            container.querySelectorAll(
                ".dashboard-event-row"
            );


        existingRows.forEach(
            row => row.remove()
        );


        if (
            !Array.isArray(events) ||
            events.length === 0
        ) {

            const emptyState =
                document.createElement("div");

            emptyState.className =
                "dashboard-event-empty";


            emptyState.innerHTML = `

                <i class="fa-regular fa-calendar-xmark"></i>

                <h4>No Upcoming Events</h4>

                <p>
                    You currently have no upcoming events.
                </p>

            `;


            container.appendChild(
                emptyState
            );


            return;
        }


        events
            .slice(0, 5)
            .forEach(event => {

                const date =
                    formatDate(
                        event.date ||
                        event.event_date ||
                        event.startDate
                    );


                const time =
                    formatTime(
                        event.date ||
                        event.event_date ||
                        event.startDate
                    );


                const registrations =
                    event.registrations ??
                    event.registrationCount ??
                    event.registeredUsers ??
                    0;


                const row =
                    document.createElement("div");

                row.className =
                    "dashboard-event-row";


                row.innerHTML = `

                    <div class="dashboard-event-date">

                        <strong>
                            ${date.day}
                        </strong>

                        <span>
                            ${date.month}
                        </span>

                    </div>


                    <div class="dashboard-event-info">

                        <h4>
                            ${escapeHTML(
                                event.title ||
                                event.name ||
                                "Untitled Event"
                            )}
                        </h4>

                        <span>

                            <i class="fa-regular fa-clock"></i>

                            ${time}

                        </span>

                    </div>


                    <div class="dashboard-event-registrations">

                        <strong>
                            ${formatNumber(
                                registrations
                            )}
                        </strong>

                        <span>
                            Registered
                        </span>

                    </div>


                    <span class="event-status upcoming">

                        Upcoming

                    </span>

                `;


                container.appendChild(
                    row
                );

            });

    }


    /* =====================================================
       ESCAPE HTML
    ===================================================== */

    function escapeHTML(value) {

        const div =
            document.createElement("div");


        div.textContent =
            String(value);


        return div.innerHTML;

    }


    /* =====================================================
       LOAD ORGANIZER STATS
    ===================================================== */

    async function loadOrganizerStats() {

        try {

            const data =
                await apiRequest(
                    "/organizer/stats"
                );


            const stats =
                data.stats ||
                data.data ||
                data;


            updateDashboardStats(
                stats
            );


            updateHeroStats(
                stats
            );


        } catch (error) {

            console.warn(
                "Organizer stats API unavailable."
            );

        }

    }


    /* =====================================================
       LOAD UPCOMING EVENTS
    ===================================================== */

    async function loadUpcomingEvents() {

        try {

            const data =
                await apiRequest(
                    "/organizer/events?status=upcoming"
                );


            const events =
                data.events ||
                data.data ||
                data;


            renderEvents(
                events
            );


        } catch (error) {

            console.warn(
                "Organizer events API unavailable."
            );

        }

    }


    /* =====================================================
       LOAD ORGANIZER DATA
    ===================================================== */

    async function loadOrganizerData() {

        if (!isLoggedIn()) {

            console.log(
                "Guest user - organizer data not loaded."
            );

            return;
        }


        await Promise.allSettled([

            loadOrganizerStats(),

            loadUpcomingEvents()

        ]);

    }


    /* =====================================================
       CREATE EVENT ACCESS
    ===================================================== */

    function setupOrganizerActions() {

        const actionLinks =
            document.querySelectorAll(
                ".organizer-feature-card a"
            );


        actionLinks.forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    if (!isLoggedIn()) {

                        event.preventDefault();

                        redirectToLogin();

                    }

                }
            );

        });

    }


    /* =====================================================
       USER ROLE CHECK
    ===================================================== */

    function checkOrganizerRole() {

        const user =
            getLoggedInUser();


        if (!user) {
            return;
        }


        const role =
            String(
                user.accountType ||
                user.role ||
                ""
            ).toLowerCase();


        if (
            role &&
            role !== "organizer" &&
            role !== "admin"
        ) {

            console.info(
                "Current account is not an organizer."
            );

        }

    }


    /* =====================================================
       AUTO REFRESH
    ===================================================== */

    function startAutoRefresh() {

        setInterval(
            () => {

                if (isLoggedIn()) {

                    loadOrganizerData();

                }

            },
            60000
        );

    }


    /* =====================================================
       INITIALIZE
    ===================================================== */

    function initOrganizerPage() {

        setupOrganizerActions();

        checkOrganizerRole();

        loadOrganizerData();

        startAutoRefresh();

    }


    /* =====================================================
       START
    ===================================================== */

    initOrganizerPage();

});
