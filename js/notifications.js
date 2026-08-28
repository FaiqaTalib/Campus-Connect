/* =========================================================
   CAMPUSCONNECT - NOTIFICATIONS PAGE
   Sidebar + Filters + Mark Read + Logout
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // ELEMENTS
    // =====================================================

    const menuBtn =
        document.getElementById("notificationsMenuBtn");

    const sidebar =
        document.getElementById("notificationsSidebar");

    const overlay =
        document.getElementById("sidebarOverlay");

    const logoutBtn =
        document.getElementById("logoutBtn");

    const markAllBtn =
        document.getElementById("markAllBtn");

    const notificationItems =
        document.querySelectorAll(".notification-item");

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const emptyState =
        document.getElementById("notificationEmpty");


    // =====================================================
    // MOBILE SIDEBAR
    // =====================================================

    if (menuBtn && sidebar && overlay) {

        menuBtn.addEventListener("click", () => {

            sidebar.classList.toggle("open");

            overlay.classList.toggle("active");

            const isOpen =
                sidebar.classList.contains("open");

            menuBtn.setAttribute(
                "aria-expanded",
                isOpen
            );

        });


        overlay.addEventListener("click", () => {

            sidebar.classList.remove("open");

            overlay.classList.remove("active");

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

        });


        // Close sidebar after clicking navigation link

        const navLinks =
            sidebar.querySelectorAll("a");

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                sidebar.classList.remove("open");

                overlay.classList.remove("active");

            });

        });

    }


    // =====================================================
    // MARK ALL AS READ
    // =====================================================

    if (markAllBtn) {

        markAllBtn.addEventListener("click", () => {

            notificationItems.forEach(item => {

                item.classList.remove("unread");

                const newBadge =
                    item.querySelector(
                        ".notification-new"
                    );

                if (newBadge) {
                    newBadge.remove();
                }

            });


            updateUnreadCount();


            // Button feedback

            const originalHTML =
                markAllBtn.innerHTML;

            markAllBtn.innerHTML =
                '<i class="fa-solid fa-check"></i> All Read';

            markAllBtn.disabled = true;


            setTimeout(() => {

                markAllBtn.innerHTML =
                    originalHTML;

                markAllBtn.disabled = false;

            }, 2000);

        });

    }


    // =====================================================
    // FILTER NOTIFICATIONS
    // =====================================================

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            const filter =
                button.dataset.filter;


            let visibleCount = 0;


            notificationItems.forEach(item => {

                let show = false;


                // All

                if (filter === "all") {

                    show = true;

                }


                // Unread

                else if (filter === "unread") {

                    show =
                        item.classList.contains(
                            "unread"
                        );

                }


                // Events / Community

                else {

                    show =
                        item.dataset.type === filter;

                }


                if (show) {

                    item.style.display = "flex";

                    visibleCount++;

                    // Small animation

                    item.classList.remove(
                        "notification-filter-show"
                    );

                    requestAnimationFrame(() => {

                        item.classList.add(
                            "notification-filter-show"
                        );

                    });

                }

                else {

                    item.style.display = "none";

                    item.classList.remove(
                        "notification-filter-show"
                    );

                }

            });


            // Empty state

            if (emptyState) {

                emptyState.hidden =
                    visibleCount !== 0;

            }

        });

    });


    // =====================================================
    // NOTIFICATION CLICK = MARK AS READ
    // =====================================================

    notificationItems.forEach(item => {

        item.addEventListener("click", event => {

            // Ignore menu button

            if (
                event.target.closest(
                    ".notification-menu"
                )
            ) {
                return;
            }


            // Already read?

            if (
                !item.classList.contains("unread")
            ) {
                return;
            }


            item.classList.remove("unread");


            const badge =
                item.querySelector(
                    ".notification-new"
                );


            if (badge) {

                badge.remove();

            }


            updateUnreadCount();

        });

    });


    // =====================================================
    // NOTIFICATION OPTIONS BUTTON
    // =====================================================

    const notificationMenus =
        document.querySelectorAll(
            ".notification-menu"
        );


    notificationMenus.forEach(menu => {

        menu.addEventListener("click", event => {

            event.stopPropagation();


            const notification =
                menu.closest(
                    ".notification-item"
                );


            if (!notification) {
                return;
            }


            // Create small action menu

            const existingMenu =
                document.querySelector(
                    ".notification-action-menu"
                );


            if (existingMenu) {
                existingMenu.remove();
            }


            const actionMenu =
                document.createElement("div");

            actionMenu.className =
                "notification-action-menu";


            const readButton =
                document.createElement("button");

            readButton.type = "button";

            readButton.innerHTML =
                '<i class="fa-solid fa-check"></i> Mark as read';


            readButton.addEventListener(
                "click",
                () => {

                    notification.classList.remove(
                        "unread"
                    );


                    const badge =
                        notification.querySelector(
                            ".notification-new"
                        );


                    if (badge) {
                        badge.remove();
                    }


                    updateUnreadCount();

                    actionMenu.remove();

                }
            );


            const removeButton =
                document.createElement("button");

            removeButton.type = "button";

            removeButton.innerHTML =
                '<i class="fa-solid fa-xmark"></i> Remove';


            removeButton.addEventListener(
                "click",
                () => {

                    notification.remove();

                    actionMenu.remove();

                    updateUnreadCount();

                    checkEmptyState();

                }
            );


            actionMenu.appendChild(readButton);

            actionMenu.appendChild(removeButton);


            document.body.appendChild(actionMenu);


            // Position menu

            const rect =
                menu.getBoundingClientRect();


            actionMenu.style.position =
                "fixed";

            actionMenu.style.top =
                `${rect.bottom + 8}px`;

            actionMenu.style.right =
                `${window.innerWidth - rect.right}px`;

        });

    });


    // =====================================================
    // CLOSE ACTION MENU
    // =====================================================

    document.addEventListener("click", event => {

        if (
            !event.target.closest(
                ".notification-action-menu"
            ) &&
            !event.target.closest(
                ".notification-menu"
            )
        ) {

            const actionMenu =
                document.querySelector(
                    ".notification-action-menu"
                );


            if (actionMenu) {

                actionMenu.remove();

            }

        }

    });


    // =====================================================
    // UPDATE UNREAD COUNT
    // =====================================================

    function updateUnreadCount() {

        const unreadItems =
            document.querySelectorAll(
                ".notification-item.unread"
            );


        const unreadCount =
            unreadItems.length;


        // Sidebar notification count

        const notificationNav =
            document.querySelector(
                '.nav-link[href="notifications.html"]'
            );


        if (notificationNav) {

            const count =
                notificationNav.querySelector(
                    ".nav-count"
                );


            if (count) {

                count.textContent =
                    unreadCount;

                count.style.display =
                    unreadCount === 0
                        ? "none"
                        : "";

            }

        }


        // Top notification dot

        const notificationDot =
            document.querySelector(
                ".notification-dot"
            );


        if (notificationDot) {

            notificationDot.style.display =
                unreadCount === 0
                    ? "none"
                    : "";

        }


        // Summary unread number

        const summaryCards =
            document.querySelectorAll(
                ".summary-card"
            );


        summaryCards.forEach(card => {

            const label =
                card.querySelector("span");

            const number =
                card.querySelector("strong");


            if (
                label &&
                number &&
                label.textContent
                    .trim()
                    .toLowerCase() === "unread"
            ) {

                number.textContent =
                    unreadCount;

            }

        });

    }


    // =====================================================
    // CHECK EMPTY STATE
    // =====================================================

    function checkEmptyState() {

        const visibleItems =
            Array.from(notificationItems)
                .filter(item => {

                    return document.body.contains(item) &&
                        item.style.display !== "none";

                });


        if (emptyState) {

            emptyState.hidden =
                visibleItems.length !== 0;

        }

    }


    // =====================================================
    // ESCAPE KEY
    // =====================================================

    document.addEventListener("keydown", event => {

        if (event.key !== "Escape") {
            return;
        }


        // Close sidebar

        if (sidebar && overlay) {

            sidebar.classList.remove("open");

            overlay.classList.remove("active");

        }


        // Close action menu

        const actionMenu =
            document.querySelector(
                ".notification-action-menu"
            );


        if (actionMenu) {

            actionMenu.remove();

        }

    });


    // =====================================================
    // INITIAL COUNT
    // =====================================================

    updateUnreadCount();


    // =====================================================
    // CONSOLE
    // =====================================================

    console.log(
        "CampusConnect Notifications JS Loaded Successfully."
    );

});
