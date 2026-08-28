
/* =========================================================
   CAMPUSCONNECT - EVENT REGISTER
   MYSQL EVENT REGISTRATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       API
    ===================================================== */

    const REGISTER_API =
        "../backend/registrations/register-event.php";

    const MY_REGISTRATIONS_API =
        "../backend/registrations/my-registrations.php";


    /* =====================================================
       GET LOGGED-IN USER
    ===================================================== */

    function getLoggedInUser() {

        try {

            const user =
                JSON.parse(
                    localStorage.getItem(
                        "campusConnectUser"
                    )
                );

            return user || null;

        } catch (error) {

            console.error(
                "User session error:",
                error
            );

            return null;
        }
    }


    /* =====================================================
       GET USER ID
    ===================================================== */

    function getUserId() {

        const user =
            getLoggedInUser();

        if (!user) {
            return "";
        }

        return (
            user.id ||
            user.userId ||
            ""
        );
    }


    /* =====================================================
       GET EVENT ID
    ===================================================== */

    function getEventId() {

        const params =
            new URLSearchParams(
                window.location.search
            );

        return (
            params.get("id") ||
            params.get("eventId") ||
            ""
        );
    }


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const registerBtn =
        document.getElementById(
            "registerBtn"
        );


    /* =====================================================
       REGISTER EVENT
    ===================================================== */

    async function registerEvent() {

        const userId =
            getUserId();

        const eventId =
            getEventId();


        /* USER CHECK */

        if (!userId) {

            showToast(
                "Please login first.",
                "error"
            );

            setTimeout(() => {

                window.location.href =
                    "login.html";

            }, 1200);

            return;
        }


        /* EVENT CHECK */

        if (!eventId) {

            showToast(
                "Event ID is missing.",
                "error"
            );

            return;
        }


        /* BUTTON LOADING */

        if (registerBtn) {

            registerBtn.disabled = true;

            registerBtn.innerHTML = `
                <i class="fa-solid fa-spinner fa-spin"></i>
                Registering...
            `;
        }


        try {

            const formData =
                new FormData();

            formData.append(
                "userId",
                userId
            );

            formData.append(
                "eventId",
                eventId
            );


            /* =============================================
               SEND TO PHP
            ============================================= */

            const response =
                await fetch(
                    REGISTER_API,
                    {
                        method: "POST",
                        body: formData
                    }
                );


            const result =
                await response.json();


            console.log(
                "Registration Response:",
                result
            );


            /* =============================================
               ALREADY REGISTERED
            ============================================= */

            if (
                result.alreadyRegistered
            ) {

                showToast(
                    "You are already registered for this event.",
                    "error"
                );

                setRegisterButtonRegistered();

                return;
            }


            /* =============================================
               ERROR
            ============================================= */

            if (
                !response.ok ||
                !result.success
            ) {

                throw new Error(
                    result.message ||
                    "Registration failed."
                );

            }


            /* =============================================
               SAVE LOCAL CACHE
            ============================================= */

            saveRegistrationLocally(
                result.registration
            );


            /* =============================================
               BUTTON SUCCESS
            ============================================= */

            setRegisterButtonRegistered();


            /* =============================================
               SUCCESS MESSAGE
            ============================================= */

            showSuccessModal(
                result.registration
            );


        } catch (error) {

            console.error(
                "Event registration error:",
                error
            );

            showToast(
                error.message ||
                "Unable to register for this event.",
                "error"
            );


            /* RESET BUTTON */

            if (registerBtn) {

                registerBtn.disabled =
                    false;

                registerBtn.innerHTML = `
                    <i class="fa-solid fa-calendar-check"></i>
                    Register Now
                `;

            }

        }

    }


    /* =====================================================
       REGISTER BUTTON
    ===================================================== */

    if (registerBtn) {

        registerBtn.addEventListener(
            "click",
            registerEvent
        );

    }


    /* =====================================================
       REGISTERED BUTTON
    ===================================================== */

    function setRegisterButtonRegistered() {

        if (!registerBtn) {
            return;
        }

        registerBtn.disabled =
            true;

        registerBtn.classList.add(
            "registered"
        );

        registerBtn.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            Registered
        `;

    }


    /* =====================================================
       SAVE LOCAL REGISTRATION
    ===================================================== */

    function saveRegistrationLocally(
        registration
    ) {

        if (!registration) {
            return;
        }


        try {

            let registrations =
                JSON.parse(
                    localStorage.getItem(
                        "campusConnectRegisteredEvents"
                    )
                ) || [];


            const exists =
                registrations.some(
                    item =>
                        String(
                            item.eventId
                        ) ===
                        String(
                            registration.eventId
                        )
                );


            if (!exists) {

                registrations.push(
                    registration
                );

            }


            localStorage.setItem(
                "campusConnectRegisteredEvents",
                JSON.stringify(
                    registrations
                )
            );


        } catch (error) {

            console.error(
                "Local registration save error:",
                error
            );

        }

    }


    /* =====================================================
       CHECK EXISTING REGISTRATION
    ===================================================== */

    async function checkExistingRegistration() {

        const userId =
            getUserId();

        const eventId =
            getEventId();


        if (
            !userId ||
            !eventId
        ) {

            return;
        }


        try {

            const response =
                await fetch(
                    `${MY_REGISTRATIONS_API}?userId=${encodeURIComponent(userId)}`,
                    {
                        method: "GET",
                        headers: {
                            "Accept":
                                "application/json"
                        }
                    }
                );


            const result =
                await response.json();


            if (
                !response.ok ||
                !result.success
            ) {

                return;
            }


            const registrations =
                result.registrations || [];


            const registered =
                registrations.some(
                    registration =>
                        String(
                            registration.eventId
                        ) ===
                        String(eventId)
                );


            if (registered) {

                setRegisterButtonRegistered();

            }

        } catch (error) {

            console.error(
                "Registration check failed:",
                error
            );

        }

    }


    /* =====================================================
       SUCCESS MODAL
    ===================================================== */

    function showSuccessModal(
        registration
    ) {

        const oldModal =
            document.querySelector(
                ".registration-success-modal"
            );


        if (oldModal) {
            oldModal.remove();
        }


        const modal =
            document.createElement(
                "div"
            );


        modal.className =
            "registration-success-modal";


        const title =
            registration?.title ||
            "Event";


        modal.innerHTML = `

            <div class="registration-success-box">

                <button
                    type="button"
                    class="registration-close"
                    aria-label="Close"
                >
                    <i class="fa-solid fa-xmark"></i>
                </button>


                <div class="registration-success-icon">

                    <i class="fa-solid fa-check"></i>

                </div>


                <h2>
                    Registered Successfully
                </h2>


                <p>
                    You have successfully registered
                    for <strong>${escapeHTML(title)}</strong>.
                </p>


                <div class="registration-success-actions">

                    <button
                        type="button"
                        class="btn btn-primary"
                        id="successCloseBtn"
                    >
                        Done
                    </button>

                </div>

            </div>

        `;


        document.body.appendChild(
            modal
        );


        const closeBtn =
            modal.querySelector(
                ".registration-close"
            );

        const doneBtn =
            modal.querySelector(
                "#successCloseBtn"
            );


        function closeModal() {

            modal.classList.remove(
                "show"
            );

            setTimeout(() => {

                modal.remove();

            }, 250);

        }


        closeBtn?.addEventListener(
            "click",
            closeModal
        );


        doneBtn?.addEventListener(
            "click",
            closeModal
        );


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


        setTimeout(() => {

            modal.classList.add(
                "show"
            );

        }, 30);

    }


    /* =====================================================
       TOAST
    ===================================================== */

    function showToast(
        message,
        type = "success"
    ) {

        const oldToast =
            document.querySelector(
                ".event-registration-toast"
            );


        if (oldToast) {
            oldToast.remove();
        }


        const toast =
            document.createElement(
                "div"
            );


        toast.className =
            `event-registration-toast ${type}`;


        const icon =
            type === "error"
                ? "fa-circle-exclamation"
                : "fa-circle-check";


        toast.innerHTML = `

            <i class="fa-solid ${icon}"></i>

            <span>
                ${escapeHTML(message)}
            </span>

        `;


        document.body.appendChild(
            toast
        );


        setTimeout(() => {

            toast.classList.add(
                "show"
            );

        }, 30);


        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

            setTimeout(() => {

                toast.remove();

            }, 300);

        }, 3500);

    }


    /* =====================================================
       ESCAPE HTML
    ===================================================== */

    function escapeHTML(value) {

        return String(
            value || ""
        )
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

    }


    /* =====================================================
       INITIAL CHECK
    ===================================================== */

    checkExistingRegistration();


    /* =====================================================
       CONSOLE
    ===================================================== */

    console.log(
        "===================================="
    );

    console.log(
        "CampusConnect Event Registration"
    );

    console.log(
        "✓ MySQL registration enabled"
    );

    console.log(
        "✓ Register API:",
        REGISTER_API
    );

    console.log(
        "✓ My Registrations API:",
        MY_REGISTRATIONS_API
    );

    console.log(
        "✓ User ID:",
        getUserId()
    );

    console.log(
        "✓ Event ID:",
        getEventId()
    );

    console.log(
        "===================================="
    );

});
