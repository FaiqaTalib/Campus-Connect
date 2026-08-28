/* =========================================================
   CAMPUSCONNECT - DASHBOARD JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. LOGIN PROTECTION
       ===================================================== */

    /*
       Login ke waqt user data localStorage mein save hona chahiye.

       Example:
       localStorage.setItem("campusConnectUser", JSON.stringify({
           name: "Ayesha Bilal",
           email: "ayesha@gmail.com",
           accountType: "Student"
       }));
    */

    const storedUser = localStorage.getItem("campusConnectUser");

    if (!storedUser) {
        window.location.href = "login.html";
        return;
    }

    let user;

    try {
        user = JSON.parse(storedUser);
    } catch (error) {
        console.error("Invalid user data:", error);

        localStorage.removeItem("campusConnectUser");
        window.location.href = "login.html";
        return;
    }


    /* =====================================================
       2. GET USER INFORMATION
       ===================================================== */

    const userName = user.name || "Student";
    const accountType = user.accountType || "Student";


    /* =====================================================
       3. HELPER - INITIALS
       ===================================================== */

    function getInitials(name) {

        if (!name) {
            return "U";
        }

        const words = name
            .trim()
            .split(/\s+/);

        if (words.length === 1) {
            return words[0]
                .substring(0, 2)
                .toUpperCase();
        }

        return (
            words[0].charAt(0) +
            words[words.length - 1].charAt(0)
        ).toUpperCase();
    }

    const initials = getInitials(userName);


    /* =====================================================
       4. UPDATE USER NAME
       ===================================================== */

    const sidebarUserName =
        document.querySelector(".sidebar-user strong");

    const topbarUserName =
        document.querySelector(".topbar-profile-info strong");

    const welcomeHeading =
        document.querySelector(".welcome-content h2");


    if (sidebarUserName) {
        sidebarUserName.textContent = userName;
    }

    if (topbarUserName) {
        topbarUserName.textContent = userName;
    }

    if (welcomeHeading) {
        welcomeHeading.textContent =
            `Hello, ${getFirstName(userName)}! 👋`;
    }


    /* =====================================================
       5. UPDATE ACCOUNT TYPE
       ===================================================== */

    const sidebarAccountType =
        document.querySelector(".sidebar-user span");

    const topbarAccountType =
        document.querySelector(".topbar-profile-info small");

    const topbarTitle =
        document.querySelector(".topbar-title span");


    if (sidebarAccountType) {
        sidebarAccountType.textContent =
            `${accountType} Account`;
    }

    if (topbarAccountType) {
        topbarAccountType.textContent =
            accountType;
    }

    if (topbarTitle) {
        topbarTitle.textContent =
            `${accountType} Portal`;
    }


    /* =====================================================
       6. UPDATE AVATARS
       ===================================================== */

    const sidebarAvatar =
        document.querySelector(".sidebar-avatar span");

    const topbarAvatar =
        document.querySelector(".topbar-avatar");


    if (sidebarAvatar) {
        sidebarAvatar.textContent = initials;
    }

    if (topbarAvatar) {
        topbarAvatar.textContent = initials;
    }


    /* =====================================================
       7. MOBILE SIDEBAR
       ===================================================== */

    const menuBtn =
        document.getElementById("dashboardMenuBtn");

    const sidebar =
        document.getElementById("dashboardSidebar");

    const overlay =
        document.getElementById("dashboardOverlay");


    function closeSidebar() {

        if (sidebar) {
            sidebar.classList.remove("open");
        }

        if (overlay) {
            overlay.classList.remove("active");
        }

    }


    if (menuBtn && sidebar && overlay) {

        menuBtn.addEventListener("click", () => {

            sidebar.classList.toggle("open");
            overlay.classList.toggle("active");

        });


        overlay.addEventListener("click", () => {
            closeSidebar();
        });

    }


    /* =====================================================
       8. CLOSE SIDEBAR AFTER NAVIGATION
       ===================================================== */

    const navigationLinks =
        document.querySelectorAll(".dashboard-nav-link");

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {
            closeSidebar();
        });

    });


    /* =====================================================
       9. LOGOUT
       ===================================================== */

    const logoutBtn =
        document.getElementById("logoutBtn");


    if (logoutBtn) {

        logoutBtn.addEventListener("click", () => {

            const confirmLogout = confirm(
                "Are you sure you want to logout?"
            );


            if (!confirmLogout) {
                return;
            }


            /*
               Remove login session
            */

            localStorage.removeItem("campusConnectUser");

            /*
               Optional legacy keys
            */

            localStorage.removeItem("loggedInUser");
            localStorage.removeItem("currentUser");
            localStorage.removeItem("isLoggedIn");


            /*
               Redirect to login
            */

            window.location.href = "login.html";

        });

    }


    /* =====================================================
       10. ACTIVE NAVIGATION
       ===================================================== */

    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();


    navigationLinks.forEach(link => {

        const linkPage =
            link.getAttribute("href");

        if (!linkPage) {
            return;
        }


        const cleanLinkPage =
            linkPage
                .split("/")
                .pop()
                .toLowerCase();


        link.classList.remove("active");


        if (
            cleanLinkPage === currentPage ||
            (
                currentPage === "" &&
                cleanLinkPage === "dashboard.html"
            )
        ) {

            link.classList.add("active");

        }

    });


    /* =====================================================
       11. DASHBOARD STATISTICS
       ===================================================== */

    /*
       Future API/database ke liye data yahan se easily
       replace kiya ja sakta hai.
    */

    const dashboardStats = {

        registeredEvents: 12,

        attendedEvents: 8,

        communities: 5,

        achievements: 7

    };


    const statCards =
        document.querySelectorAll(
            ".dashboard-overview-card"
        );


    if (statCards.length >= 4) {

        updateStat(
            statCards[0],
            dashboardStats.registeredEvents
        );

        updateStat(
            statCards[1],
            dashboardStats.attendedEvents
        );

        updateStat(
            statCards[2],
            dashboardStats.communities
        );

        updateStat(
            statCards[3],
            dashboardStats.achievements
        );

    }


    /* =====================================================
       12. SEARCH BUTTON
       ===================================================== */

    const searchButton =
        document.querySelector(
            '.topbar-icon-btn[aria-label="Search"]'
        );


    if (searchButton) {

        searchButton.addEventListener("click", () => {

            window.location.href = "events.html";

        });

    }


    /* =====================================================
       13. NOTIFICATION BUTTON
       ===================================================== */

    const notificationButton =
        document.querySelector(
            '.notification-btn'
        );


    if (notificationButton) {

        notificationButton.addEventListener(
            "click",
            () => {

                alert(
                    "You have new CampusConnect notifications."
                );

            }
        );

    }


    /* =====================================================
       14. QUICK ACTIONS
       ===================================================== */

    const quickActions =
        document.querySelectorAll(
            ".quick-action"
        );


    quickActions.forEach(action => {

        action.addEventListener("click", () => {

            closeSidebar();

        });

    });


    /* =====================================================
       15. PREVENT BACK BUTTON AFTER LOGOUT
       ===================================================== */

    window.addEventListener("pageshow", event => {

        if (event.persisted) {

            const session =
                localStorage.getItem(
                    "campusConnectUser"
                );

            if (!session) {
                window.location.href = "login.html";
            }

        }

    });

});


/* =========================================================
   HELPER FUNCTIONS
   ========================================================= */


/* Get first name */

function getFirstName(name) {

    if (!name) {
        return "Student";
    }

    return name
        .trim()
        .split(/\s+/)[0];

}


/* Update dashboard statistic */

function updateStat(card, value) {

    if (!card) {
        return;
    }

    const number =
        card.querySelector(
            ".overview-content strong"
        );

    if (number) {
        number.textContent = value;
    }

}
