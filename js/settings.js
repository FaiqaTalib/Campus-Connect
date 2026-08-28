/* =========================================================
   CAMPUSCONNECT - SETTINGS PAGE
   Settings Management + Theme + Notifications + Security
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const settingsMenuBtn = document.getElementById("settingsMenuBtn");
    const settingsSidebar = document.getElementById("settingsSidebar");
    const settingsOverlay = document.getElementById("settingsOverlay");

    const saveSettingsBtn = document.getElementById("saveSettings");
    const resetSettingsBtn = document.getElementById("resetSettings");

    const appearanceOptions =
        document.querySelectorAll(".appearance-option");

    const twoFactorBtn = document.getElementById("twoFactorBtn");
    const activityBtn = document.getElementById("activityBtn");
    const deleteAccountBtn = document.getElementById("deleteAccountBtn");
    const settingsLogout = document.getElementById("settingsLogout");

    const languageSelect = document.getElementById("languageSelect");
    const timezoneSelect = document.getElementById("timezoneSelect");
    const eventReminder = document.getElementById("eventReminder");


    /* =====================================================
       SETTINGS STORAGE KEY
    ===================================================== */

    const SETTINGS_KEY = "campusConnectSettings";


    /* =====================================================
       DEFAULT SETTINGS
    ===================================================== */

    const defaultSettings = {

        language: "en",

        timezone: "pk",

        eventReminder: true,

        eventUpdates: true,

        newEvents: true,

        communityActivity: true,

        emailNotifications: false,

        profileVisibility: true,

        showEventActivity: false,

        communityDiscoverability: true,

        twoFactor: false,

        theme: "light"
    };


    /* =====================================================
       LOAD SETTINGS
    ===================================================== */

    let settings = loadSettings();


    function loadSettings() {

        try {

            const savedSettings =
                localStorage.getItem(SETTINGS_KEY);

            if (savedSettings) {

                return {
                    ...defaultSettings,
                    ...JSON.parse(savedSettings)
                };

            }

        } catch (error) {

            console.error(
                "Unable to load settings:",
                error
            );

        }

        return { ...defaultSettings };
    }


    /* =====================================================
       SAVE SETTINGS TO LOCAL STORAGE
    ===================================================== */

    function saveToStorage() {

        localStorage.setItem(
            SETTINGS_KEY,
            JSON.stringify(settings)
        );

    }


    /* =====================================================
       MOBILE SIDEBAR
    ===================================================== */

    function openSidebar() {

        if (!settingsSidebar || !settingsOverlay) {
            return;
        }

        settingsSidebar.classList.add("open");
        settingsOverlay.classList.add("active");

    }


    function closeSidebar() {

        if (!settingsSidebar || !settingsOverlay) {
            return;
        }

        settingsSidebar.classList.remove("open");
        settingsOverlay.classList.remove("active");

    }


    if (settingsMenuBtn) {

        settingsMenuBtn.addEventListener(
            "click",
            () => {

                if (
                    settingsSidebar.classList.contains("open")
                ) {

                    closeSidebar();

                } else {

                    openSidebar();

                }

            }
        );

    }


    if (settingsOverlay) {

        settingsOverlay.addEventListener(
            "click",
            closeSidebar
        );

    }


    /* =====================================================
       CLOSE MOBILE MENU WHEN NAVIGATION LINK IS CLICKED
    ===================================================== */

    const settingsNavLinks =
        document.querySelectorAll(".settings-nav-link");

    settingsNavLinks.forEach(link => {

        link.addEventListener("click", () => {

            closeSidebar();

        });

    });


    /* =====================================================
       GET ALL CHECKBOXES
    ===================================================== */

    const checkboxes =
        document.querySelectorAll(
            '.settings-switch input[type="checkbox"]'
        );


    /* =====================================================
       APPLY SETTINGS TO UI
    ===================================================== */

    function applySettingsToUI() {

        /* Language */

        if (languageSelect) {

            languageSelect.value =
                settings.language;

        }


        /* Timezone */

        if (timezoneSelect) {

            timezoneSelect.value =
                settings.timezone;

        }


        /* Event Reminder */

        if (eventReminder) {

            eventReminder.checked =
                settings.eventReminder;

        }


        /* Other checkbox settings */

        const checkboxMap = {

            "eventReminder":
                "eventReminder",

            "eventUpdates":
                "eventUpdates",

            "newEvents":
                "newEvents",

            "communityActivity":
                "communityActivity",

            "emailNotifications":
                "emailNotifications",

            "profileVisibility":
                "profileVisibility",

            "showEventActivity":
                "showEventActivity",

            "communityDiscoverability":
                "communityDiscoverability"

        };


        Object.keys(checkboxMap).forEach(key => {

            const checkbox =
                document.getElementById(
                    checkboxMap[key]
                );

            if (checkbox) {

                checkbox.checked =
                    Boolean(settings[key]);

            }

        });


        /* Two Factor */

        updateTwoFactorUI();


        /* Theme */

        applyTheme(
            settings.theme
        );


        /* Appearance buttons */

        appearanceOptions.forEach(option => {

            option.classList.toggle(
                "active",
                option.dataset.theme === settings.theme
            );

        });

    }


    /* =====================================================
       APPLY THEME
    ===================================================== */

    function applyTheme(theme) {

        const body =
            document.body;

        if (!body) {
            return;
        }


        body.classList.remove(
            "theme-light",
            "theme-dark"
        );


        if (theme === "dark") {

            body.classList.add(
                "theme-dark"
            );

        }

        else if (theme === "light") {

            body.classList.add(
                "theme-light"
            );

        }

        else if (theme === "system") {

            const prefersDark =
                window.matchMedia(
                    "(prefers-color-scheme: dark)"
                ).matches;

            body.classList.add(
                prefersDark
                    ? "theme-dark"
                    : "theme-light"
            );

        }

    }


    /* =====================================================
       APPEARANCE SWITCHER
    ===================================================== */

    appearanceOptions.forEach(option => {

        option.addEventListener(
            "click",
            () => {

                const selectedTheme =
                    option.dataset.theme;

                if (!selectedTheme) {
                    return;
                }


                settings.theme =
                    selectedTheme;


                appearanceOptions.forEach(item => {

                    item.classList.remove(
                        "active"
                    );

                });


                option.classList.add(
                    "active"
                );


                applyTheme(
                    selectedTheme
                );


                saveToStorage();

            }
        );

    });


    /* =====================================================
       TWO FACTOR AUTHENTICATION
    ===================================================== */

    function updateTwoFactorUI() {

        if (!twoFactorBtn) {
            return;
        }


        if (settings.twoFactor) {

            twoFactorBtn.textContent =
                "Enabled";

            twoFactorBtn.classList.add(
                "enabled"
            );

        } else {

            twoFactorBtn.textContent =
                "Enable";

            twoFactorBtn.classList.remove(
                "enabled"
            );

        }

    }


    if (twoFactorBtn) {

        twoFactorBtn.addEventListener(
            "click",
            () => {

                settings.twoFactor =
                    !settings.twoFactor;


                updateTwoFactorUI();

                saveToStorage();


                showNotification(
                    settings.twoFactor
                        ? "Two-Factor Authentication enabled."
                        : "Two-Factor Authentication disabled.",
                    "success"
                );

            }
        );

    }


    /* =====================================================
       LOGIN ACTIVITY
    ===================================================== */

    if (activityBtn) {

        activityBtn.addEventListener(
            "click",
            () => {

                showModal(
                    "Login Activity",
                    `
                    <div class="settings-modal-content">

                        <div class="modal-activity">

                            <div class="modal-activity-icon">
                                <i class="fa-solid fa-desktop"></i>
                            </div>

                            <div>
                                <strong>Current Session</strong>
                                <span>Active now</span>
                            </div>

                            <b>Current</b>

                        </div>

                        <div class="modal-activity">

                            <div class="modal-activity-icon">
                                <i class="fa-solid fa-globe"></i>
                            </div>

                            <div>
                                <strong>CampusConnect Web</strong>
                                <span>Recent browser session</span>
                            </div>

                            <b>Recent</b>

                        </div>

                        <p class="modal-note">
                            Detailed login activity will become
                            available when backend authentication
                            is connected.
                        </p>

                    </div>
                    `
                );

            }
        );

    }


    /* =====================================================
       CHECKBOX CHANGE
    ===================================================== */

    checkboxes.forEach(checkbox => {

        checkbox.addEventListener(
            "change",
            () => {

                const id =
                    checkbox.id;

                if (!id) {
                    return;
                }


                settings[id] =
                    checkbox.checked;


                saveToStorage();

            }
        );

    });


    /* =====================================================
       LANGUAGE CHANGE
    ===================================================== */

    if (languageSelect) {

        languageSelect.addEventListener(
            "change",
            () => {

                settings.language =
                    languageSelect.value;

                saveToStorage();

            }
        );

    }


    /* =====================================================
       TIMEZONE CHANGE
    ===================================================== */

    if (timezoneSelect) {

        timezoneSelect.addEventListener(
            "change",
            () => {

                settings.timezone =
                    timezoneSelect.value;

                saveToStorage();

            }
        );

    }


    /* =====================================================
       SAVE CHANGES BUTTON
    ===================================================== */

    if (saveSettingsBtn) {

        saveSettingsBtn.addEventListener(
            "click",
            () => {

                collectCurrentSettings();

                saveToStorage();


                const originalHTML =
                    saveSettingsBtn.innerHTML;


                saveSettingsBtn.innerHTML =
                    `
                    <i class="fa-solid fa-circle-check"></i>
                    Saved
                    `;


                saveSettingsBtn.classList.add(
                    "saved"
                );


                showNotification(
                    "Your settings have been saved successfully.",
                    "success"
                );


                setTimeout(() => {

                    saveSettingsBtn.innerHTML =
                        originalHTML;

                    saveSettingsBtn.classList.remove(
                        "saved"
                    );

                }, 1800);

            }
        );

    }


    /* =====================================================
       COLLECT CURRENT SETTINGS
    ===================================================== */

    function collectCurrentSettings() {

        if (languageSelect) {

            settings.language =
                languageSelect.value;

        }


        if (timezoneSelect) {

            settings.timezone =
                timezoneSelect.value;

        }


        checkboxes.forEach(checkbox => {

            if (checkbox.id) {

                settings[checkbox.id] =
                    checkbox.checked;

            }

        });

    }


    /* =====================================================
       RESET SETTINGS
    ===================================================== */

    if (resetSettingsBtn) {

        resetSettingsBtn.addEventListener(
            "click",
            () => {

                const confirmed =
                    confirm(
                        "Reset all CampusConnect settings to their default values?"
                    );


                if (!confirmed) {
                    return;
                }


                settings =
                    { ...defaultSettings };


                saveToStorage();

                applySettingsToUI();


                showNotification(
                    "Settings have been reset to default.",
                    "success"
                );

            }
        );

    }


    /* =====================================================
       DELETE ACCOUNT
    ===================================================== */

    if (deleteAccountBtn) {

        deleteAccountBtn.addEventListener(
            "click",
            () => {

                showModal(
                    "Delete Account",
                    `
                    <div class="delete-confirmation">

                        <div class="delete-warning-icon">
                            <i class="fa-solid fa-triangle-exclamation"></i>
                        </div>

                        <h3>
                            Are you sure?
                        </h3>

                        <p>
                            This action will permanently delete
                            your CampusConnect account and associated
                            data. This cannot be undone.
                        </p>

                        <div class="delete-modal-actions">

                            <button
                                type="button"
                                class="modal-cancel"
                                id="cancelDelete">

                                Cancel

                            </button>

                            <button
                                type="button"
                                class="modal-delete"
                                id="confirmDelete">

                                Delete Account

                            </button>

                        </div>

                    </div>
                    `
                );


                const cancelDelete =
                    document.getElementById(
                        "cancelDelete"
                    );

                const confirmDelete =
                    document.getElementById(
                        "confirmDelete"
                    );


                if (cancelDelete) {

                    cancelDelete.addEventListener(
                        "click",
                        closeModal
                    );

                }


                if (confirmDelete) {

                    confirmDelete.addEventListener(
                        "click",
                        () => {

                            /*
                              Backend authentication can be
                              connected here later.
                            */

                            localStorage.removeItem(
                                "campusConnectUser"
                            );

                            localStorage.removeItem(
                                SETTINGS_KEY
                            );


                            closeModal();


                            showNotification(
                                "Account deletion request received.",
                                "success"
                            );


                            setTimeout(() => {

                                window.location.href =
                                    "login.html";

                            }, 1500);

                        }
                    );

                }

            }
        );

    }


    /* =====================================================
       LOGOUT
    ===================================================== */

    if (settingsLogout) {

        settingsLogout.addEventListener(
            "click",
            () => {

                const confirmed =
                    confirm(
                        "Are you sure you want to logout?"
                    );


                if (!confirmed) {
                    return;
                }


                localStorage.removeItem(
                    "campusConnectUser"
                );


                window.location.href =
                    "login.html";

            }
        );

    }


    /* =====================================================
       MODAL SYSTEM
    ===================================================== */

    function showModal(title, content) {

        closeModal();


        const modal =
            document.createElement("div");

        modal.className =
            "settings-modal-overlay";


        modal.innerHTML =
            `
            <div class="settings-modal">

                <button
                    type="button"
                    class="settings-modal-close"
                    aria-label="Close">

                    <i class="fa-solid fa-xmark"></i>

                </button>

                <div class="settings-modal-header">

                    <h2>${title}</h2>

                </div>

                ${content}

            </div>
            `;


        document.body.appendChild(
            modal
        );


        const closeButton =
            modal.querySelector(
                ".settings-modal-close"
            );


        if (closeButton) {

            closeButton.addEventListener(
                "click",
                closeModal
            );

        }


        modal.addEventListener(
            "click",
            event => {

                if (
                    event.target === modal
                ) {

                    closeModal();

                }

            }
        );


        document.addEventListener(
            "keydown",
            handleEscape
        );

    }


    function closeModal() {

        const modal =
            document.querySelector(
                ".settings-modal-overlay"
            );


        if (modal) {

            modal.remove();

        }


        document.removeEventListener(
            "keydown",
            handleEscape
        );

    }


    function handleEscape(event) {

        if (
            event.key === "Escape"
        ) {

            closeModal();

        }

    }


    /* =====================================================
       TOAST NOTIFICATION
    ===================================================== */

    function showNotification(
        message,
        type = "success"
    ) {

        const existing =
            document.querySelector(
                ".settings-toast"
            );


        if (existing) {
            existing.remove();
        }


        const toast =
            document.createElement("div");

        toast.className =
            `settings-toast ${type}`;


        toast.innerHTML =
            `
            <div class="toast-icon">

                <i class="fa-solid ${
                    type === "success"
                        ? "fa-circle-check"
                        : "fa-circle-info"
                }"></i>

            </div>

            <div class="toast-content">

                <strong>
                    ${type === "success"
                        ? "Success"
                        : "Notice"}
                </strong>

                <span>
                    ${message}
                </span>

            </div>

            <button
                type="button"
                class="toast-close"
                aria-label="Close">

                <i class="fa-solid fa-xmark"></i>

            </button>
            `;


        document.body.appendChild(
            toast
        );


        requestAnimationFrame(() => {

            toast.classList.add(
                "show"
            );

        });


        const closeButton =
            toast.querySelector(
                ".toast-close"
            );


        if (closeButton) {

            closeButton.addEventListener(
                "click",
                () => removeToast(toast)
            );

        }


        setTimeout(() => {

            removeToast(toast);

        }, 3500);

    }


    function removeToast(toast) {

        if (!toast) {
            return;
        }


        toast.classList.remove(
            "show"
        );


        setTimeout(() => {

            toast.remove();

        }, 300);

    }


    /* =====================================================
       SYSTEM THEME CHANGE
    ===================================================== */

    const systemTheme =
        window.matchMedia(
            "(prefers-color-scheme: dark)"
        );


    systemTheme.addEventListener(
        "change",
        () => {

            if (
                settings.theme === "system"
            ) {

                applyTheme(
                    "system"
                );

            }

        }
    );


    /* =====================================================
       INITIALIZE
    ===================================================== */

    applySettingsToUI();


    console.log(
        "CampusConnect Settings initialized successfully."
    );

});
