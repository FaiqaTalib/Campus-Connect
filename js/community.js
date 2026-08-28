/* =========================================================
   CAMPUSCONNECT - COMMUNITY PAGE
   Search + Filter + Join Community + Backend Ready
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // ELEMENTS
    // =====================================================

    const searchInput = document.getElementById("communitySearch");
    const communityGrid = document.getElementById("communityGrid");
    const communityEmpty = document.getElementById("communityEmpty");

    const filterButtons = document.querySelectorAll(
        ".community-filter-btn"
    );

    const communityCards = document.querySelectorAll(
        ".community-card"
    );


    // =====================================================
    // USER / API CONFIG
    // =====================================================

    const API_BASE_URL = "http://localhost:5000/api";


    // =====================================================
    // GET LOGGED-IN USER
    // =====================================================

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


    // =====================================================
    // SEARCH + FILTER
    // =====================================================

    let currentCategory = "all";


    function filterCommunities() {

        const searchTerm = searchInput
            ? searchInput.value
                .trim()
                .toLowerCase()
            : "";


        let visibleCount = 0;


        communityCards.forEach(card => {

            const category =
                (card.dataset.category || "")
                    .toLowerCase();

            const title =
                card.querySelector("h3")
                    ?.textContent
                    .toLowerCase() || "";

            const description =
                card.querySelector("p")
                    ?.textContent
                    .toLowerCase() || "";


            const categoryMatch =
                currentCategory === "all" ||
                category === currentCategory;


            const searchMatch =
                title.includes(searchTerm) ||
                description.includes(searchTerm) ||
                category.includes(searchTerm);


            if (categoryMatch && searchMatch) {

                card.style.display = "";

                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });


        // =================================================
        // EMPTY STATE
        // =================================================

        if (communityEmpty) {

            communityEmpty.hidden =
                visibleCount !== 0;

        }

    }


    // =====================================================
    // SEARCH EVENT
    // =====================================================

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterCommunities
        );

    }


    // =====================================================
    // CATEGORY FILTER
    // =====================================================

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            currentCategory =
                button.dataset.filter || "all";


            filterCommunities();

        });

    });


    // =====================================================
    // CHECK LOGIN
    // =====================================================

    function requireLogin() {

        const user = getLoggedInUser();


        if (!user) {

            const shouldLogin =
                confirm(
                    "Please login to join a community.\n\nWould you like to login now?"
                );


            if (shouldLogin) {

                window.location.href =
                    "login.html";

            }

            return null;
        }


        return user;

    }


    // =====================================================
    // JOIN COMMUNITY
    // =====================================================

    async function joinCommunity(
        communityId,
        communityName,
        button
    ) {

        const user = requireLogin();


        if (!user) {
            return;
        }


        // Disable button while request is processing

        const originalText =
            button.innerHTML;

        button.disabled = true;

        button.innerHTML = `
            <i class="fa-solid fa-spinner fa-spin"></i>
            Joining...
        `;


        try {

            const response = await fetch(
                `${API_BASE_URL}/communities/${communityId}/join`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        userId:
                            user.id ||
                            user.userId,

                        communityId:
                            communityId

                    })

                }
            );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Unable to join community."
                );

            }


            // =================================================
            // SUCCESS
            // =================================================

            button.classList.add("joined");

            button.innerHTML = `
                <i class="fa-solid fa-check"></i>
                Joined
            `;


            // Update member count

            const card =
                button.closest(".community-card");


            if (card) {

                const memberElement =
                    card.querySelector(
                        ".community-card-meta span:first-child"
                    );


                if (memberElement) {

                    const currentText =
                        memberElement.textContent;


                    const match =
                        currentText.match(/\d+/);


                    if (match) {

                        const currentMembers =
                            parseInt(
                                match[0],
                                10
                            );


                        memberElement.innerHTML = `
                            <i class="fa-solid fa-users"></i>
                            ${currentMembers + 1} Members
                        `;

                    }

                }

            }


            showMessage(
                data.message ||
                `You joined ${communityName}!`,
                "success"
            );


        } catch (error) {

            console.error(
                "Join community error:",
                error
            );


            button.disabled = false;

            button.innerHTML =
                originalText;


            showMessage(
                error.message ||
                "Something went wrong. Please try again.",
                "error"
            );

        }

    }


    // =====================================================
    // JOIN BUTTONS
    // =====================================================

    const joinButtons =
        document.querySelectorAll(
            ".community-card-link"
        );


    joinButtons.forEach(button => {

        button.addEventListener(
            "click",
            async event => {

                event.preventDefault();


                const card =
                    button.closest(
                        ".community-card"
                    );


                if (!card) {
                    return;
                }


                const communityName =
                    card.querySelector("h3")
                        ?.textContent
                        .trim() ||
                    "Community";


                /*
                    Temporary ID.

                    Later these IDs will come
                    directly from MySQL/API.
                */

                const communityId =
                    card.dataset.id ||
                    communityName
                        .toLowerCase()
                        .replace(
                            /[^a-z0-9]+/g,
                            "-"
                        )
                        .replace(
                            /^-|-$/g,
                            ""
                        );


                await joinCommunity(
                    communityId,
                    communityName,
                    button
                );

            }
        );

    });


    // =====================================================
    // SUCCESS / ERROR MESSAGE
    // =====================================================

    function showMessage(
        message,
        type = "success"
    ) {

        const oldMessage =
            document.querySelector(
                ".community-toast"
            );


        if (oldMessage) {
            oldMessage.remove();
        }


        const toast =
            document.createElement("div");


        toast.className =
            `community-toast ${type}`;


        toast.innerHTML = `

            <div class="community-toast-icon">

                <i class="fa-solid ${
                    type === "success"
                        ? "fa-check"
                        : "fa-circle-exclamation"
                }"></i>

            </div>

            <span>
                ${message}
            </span>

            <button
                type="button"
                aria-label="Close message">

                <i class="fa-solid fa-xmark"></i>

            </button>

        `;


        document.body.appendChild(toast);


        requestAnimationFrame(() => {

            toast.classList.add("show");

        });


        const closeButton =
            toast.querySelector("button");


        closeButton.addEventListener(
            "click",
            () => {

                toast.classList.remove("show");

                setTimeout(
                    () => toast.remove(),
                    300
                );

            }
        );


        setTimeout(() => {

            if (toast.isConnected) {

                toast.classList.remove(
                    "show"
                );

                setTimeout(
                    () => toast.remove(),
                    300
                );

            }

        }, 4000);

    }


    // =====================================================
    // LOAD COMMUNITIES FROM BACKEND
    // =====================================================

    async function loadCommunities() {

        /*
            Backend API ready.

            When this endpoint exists:

            GET /api/communities

            MySQL data will replace
            the hard-coded HTML cards.
        */

        try {

            const response =
                await fetch(
                    `${API_BASE_URL}/communities`
                );


            if (!response.ok) {

                throw new Error(
                    "Community API unavailable"
                );

            }


            const data =
                await response.json();


            if (
                !data ||
                !Array.isArray(data.communities)
            ) {

                return;

            }


            renderCommunities(
                data.communities
            );


        } catch (error) {

            /*
                Don't break the page if
                backend isn't running yet.

                Existing HTML communities
                remain visible.
            */

            console.warn(
                "Community backend not available yet:",
                error.message
            );

        }

    }


    // =====================================================
    // RENDER BACKEND COMMUNITIES
    // =====================================================

    function renderCommunities(
        communities
    ) {

        if (!communityGrid) {
            return;
        }


        communityGrid.innerHTML = "";


        communities.forEach(
            community => {

                const card =
                    document.createElement(
                        "article"
                    );


                card.className =
                    "community-card";


                card.dataset.category =
                    community.category ||
                    "general";


                card.dataset.id =
                    community.id;


                card.innerHTML = `

                    <div class="community-card-top">

                        <div class="community-card-icon">

                            <i class="${
                                community.icon ||
                                "fa-solid fa-users"
                            }"></i>

                        </div>

                        <span>
                            ${
                                community.category ||
                                "Community"
                            }
                        </span>

                    </div>


                    <h3>
                        ${
                            escapeHTML(
                                community.name
                            )
                        }
                    </h3>


                    <p>
                        ${
                            escapeHTML(
                                community.description ||
                                ""
                            )
                        }
                    </p>


                    <div class="community-card-meta">

                        <span>

                            <i class="fa-solid fa-users"></i>

                            ${
                                community.member_count ||
                                0
                            } Members

                        </span>


                        <span>

                            <i class="fa-solid fa-circle"></i>

                            ${
                                community.status ||
                                "Active"
                            }

                        </span>

                    </div>


                    <a
                        href="#"
                        class="community-card-link">

                        Join Community

                        <i class="fa-solid fa-arrow-right"></i>

                    </a>

                `;


                communityGrid.appendChild(
                    card
                );

            }
        );


        // Re-bind buttons

        bindJoinButtons();


        filterCommunities();

    }


    // =====================================================
    // BIND JOIN BUTTONS
    // =====================================================

    function bindJoinButtons() {

        const buttons =
            document.querySelectorAll(
                ".community-card-link"
            );


        buttons.forEach(button => {

            // Prevent duplicate listeners

            if (
                button.dataset.bound === "true"
            ) {
                return;
            }


            button.dataset.bound = "true";


            button.addEventListener(
                "click",
                async event => {

                    event.preventDefault();


                    const card =
                        button.closest(
                            ".community-card"
                        );


                    if (!card) {
                        return;
                    }


                    const communityId =
                        card.dataset.id;


                    const communityName =
                        card.querySelector("h3")
                            ?.textContent
                            .trim() ||
                        "Community";


                    await joinCommunity(
                        communityId,
                        communityName,
                        button
                    );

                }
            );

        });

    }


    // =====================================================
    // ESCAPE HTML
    // =====================================================

    function escapeHTML(value) {

        const div =
            document.createElement("div");


        div.textContent =
            value ?? "";


        return div.innerHTML;

    }


    // =====================================================
    // INITIALIZE
    // =====================================================

    bindJoinButtons();

    filterCommunities();


    /*
        Backend loading intentionally disabled
        until the API is created.

        Later enable:

        loadCommunities();
    */

    console.log(
        "CampusConnect Community JS initialized successfully."
    );

});
