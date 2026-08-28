/* =========================================================
   CAMPUSCONNECT - FEEDBACK
   Feedback Form + Backend Integration
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // ELEMENTS
    // =====================================================

    const feedbackForm = document.getElementById("feedbackForm");

    if (!feedbackForm) return;

    const nameInput = document.getElementById("feedbackName");
    const emailInput = document.getElementById("feedbackEmail");
    const eventInput = document.getElementById("feedbackEvent");
    const messageInput = document.getElementById("feedbackMessage");
    const anonymousInput = document.getElementById("anonymousFeedback");
    const successBox = document.getElementById("feedbackSuccess");
    const submitButton = feedbackForm.querySelector(".feedback-submit");

    const API_URL = "http://localhost:5000/api";


    // =====================================================
    // GET LOGGED-IN USER
    // =====================================================

    function getLoggedInUser() {

        try {

            const user = localStorage.getItem("campusConnectUser");

            if (!user) return null;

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
    // AUTO FILL USER INFORMATION
    // =====================================================

    const currentUser = getLoggedInUser();

    if (currentUser) {

        if (currentUser.name) {
            nameInput.value = currentUser.name;
        }

        if (currentUser.email) {
            emailInput.value = currentUser.email;
        }

    }


    // =====================================================
    // ANONYMOUS FEEDBACK
    // =====================================================

    anonymousInput.addEventListener("change", () => {

        if (anonymousInput.checked) {

            nameInput.value = "";
            emailInput.value = "";

            nameInput.disabled = true;
            emailInput.disabled = true;

            nameInput.removeAttribute("required");
            emailInput.removeAttribute("required");

            nameInput.placeholder = "Anonymous";
            emailInput.placeholder = "Anonymous";

        } else {

            nameInput.disabled = false;
            emailInput.disabled = false;

            nameInput.setAttribute("required", "required");
            emailInput.setAttribute("required", "required");

            nameInput.placeholder = "Enter your name";
            emailInput.placeholder = "Enter your email";

            // Restore logged-in user
            if (currentUser) {

                if (currentUser.name) {
                    nameInput.value = currentUser.name;
                }

                if (currentUser.email) {
                    emailInput.value = currentUser.email;
                }
            }
        }
    });


    // =====================================================
    // RATING
    // =====================================================

    const ratingInputs = document.querySelectorAll(
        'input[name="rating"]'
    );

    ratingInputs.forEach((input) => {

        input.addEventListener("change", () => {

            console.log(
                "Selected Rating:",
                input.value
            );

        });

    });


    // =====================================================
    // VALIDATION
    // =====================================================

    function validateFeedback() {

        const message = messageInput.value.trim();

        // Anonymous validation
        if (!anonymousInput.checked) {

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();

            if (!name) {

                showError(
                    "Please enter your full name."
                );

                nameInput.focus();

                return false;
            }

            if (!email) {

                showError(
                    "Please enter your email address."
                );

                emailInput.focus();

                return false;
            }

            if (!isValidEmail(email)) {

                showError(
                    "Please enter a valid email address."
                );

                emailInput.focus();

                return false;
            }
        }


        // Rating
        const selectedRating =
            document.querySelector(
                'input[name="rating"]:checked'
            );

        if (!selectedRating) {

            showError(
                "Please select your experience rating."
            );

            return false;
        }


        // Message
        if (!message) {

            showError(
                "Please enter your feedback."
            );

            messageInput.focus();

            return false;
        }


        if (message.length < 5) {

            showError(
                "Feedback must contain at least 5 characters."
            );

            messageInput.focus();

            return false;
        }


        return true;
    }


    // =====================================================
    // EMAIL VALIDATION
    // =====================================================

    function isValidEmail(email) {

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(email);
    }


    // =====================================================
    // ERROR MESSAGE
    // =====================================================

    function showError(message) {

        hideSuccess();

        // Existing error remove
        const oldError =
            feedbackForm.querySelector(".feedback-error");

        if (oldError) {
            oldError.remove();
        }


        const errorBox =
            document.createElement("div");

        errorBox.className = "feedback-error";

        errorBox.innerHTML = `
            <i class="fa-solid fa-circle-exclamation"></i>

            <div>
                <strong>Unable to Submit</strong>
                <p>${escapeHTML(message)}</p>
            </div>
        `;


        feedbackForm.insertBefore(
            errorBox,
            submitButton
        );


        setTimeout(() => {

            if (errorBox) {
                errorBox.remove();
            }

        }, 5000);
    }


    // =====================================================
    // SUCCESS MESSAGE
    // =====================================================

    function showSuccess() {

        // Remove error
        const oldError =
            feedbackForm.querySelector(".feedback-error");

        if (oldError) {
            oldError.remove();
        }


        successBox.hidden = false;

        successBox.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }


    // =====================================================
    // HIDE SUCCESS
    // =====================================================

    function hideSuccess() {

        successBox.hidden = true;
    }


    // =====================================================
    // LOADING STATE
    // =====================================================

    function setLoading(isLoading) {

        if (isLoading) {

            submitButton.disabled = true;

            submitButton.innerHTML = `
                <span>
                    Submitting...
                </span>

                <i class="fa-solid fa-spinner fa-spin"></i>
            `;

        } else {

            submitButton.disabled = false;

            submitButton.innerHTML = `
                <span>
                    Submit Feedback
                </span>

                <i class="fa-solid fa-paper-plane"></i>
            `;
        }
    }


    // =====================================================
    // SUBMIT FEEDBACK
    // =====================================================

    feedbackForm.addEventListener(
        "submit",
        async (event) => {

            event.preventDefault();

            hideSuccess();


            // Validation
            if (!validateFeedback()) {
                return;
            }


            // Selected rating
            const selectedRating =
                document.querySelector(
                    'input[name="rating"]:checked'
                );


            const rating =
                selectedRating
                    ? Number(selectedRating.value)
                    : null;


            // =================================================
            // CREATE DATA
            // =================================================

            const feedbackData = {

                name: anonymousInput.checked
                    ? "Anonymous"
                    : nameInput.value.trim(),

                email: anonymousInput.checked
                    ? null
                    : emailInput.value.trim(),

                event: eventInput.value || null,

                rating: rating,

                message: messageInput.value.trim(),

                anonymous:
                    anonymousInput.checked,

                userId:
                    currentUser?.id ||
                    currentUser?._id ||
                    null
            };


            console.log(
                "Feedback Data:",
                feedbackData
            );


            // =================================================
            // LOADING
            // =================================================

            setLoading(true);


            try {

                // =================================================
                // BACKEND REQUEST
                // =================================================

                const response = await fetch(
                    `${API_URL}/feedback`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify(
                                feedbackData
                            )
                    }
                );


                // =================================================
                // RESPONSE
                // =================================================

                const data =
                    await response.json();


                if (!response.ok) {

                    throw new Error(
                        data.message ||
                        "Failed to submit feedback."
                    );
                }


                console.log(
                    "Feedback submitted:",
                    data
                );


                // =================================================
                // SUCCESS
                // =================================================

                showSuccess();


                // =================================================
                // RESET FORM
                // =================================================

                feedbackForm.reset();


                // Restore logged-in information
                if (
                    currentUser &&
                    !anonymousInput.checked
                ) {

                    if (currentUser.name) {
                        nameInput.value =
                            currentUser.name;
                    }

                    if (currentUser.email) {
                        emailInput.value =
                            currentUser.email;
                    }
                }


            } catch (error) {

                console.error(
                    "Feedback submission error:",
                    error
                );


                // =================================================
                // BACKEND OFFLINE
                // =================================================

                if (
                    error.message.includes(
                        "Failed to fetch"
                    )
                ) {

                    showError(
                        "Backend server is not running. Please start your CampusConnect backend."
                    );

                } else {

                    showError(
                        error.message ||
                        "Something went wrong. Please try again."
                    );
                }


            } finally {

                setLoading(false);
            }

        }
    );


    // =====================================================
    // REMOVE ERROR WHILE USER TYPES
    // =====================================================

    [
        nameInput,
        emailInput,
        messageInput
    ].forEach((input) => {

        input.addEventListener(
            "input",
            () => {

                const errorBox =
                    feedbackForm.querySelector(
                        ".feedback-error"
                    );

                if (errorBox) {
                    errorBox.remove();
                }

            }
        );

    });


    // =====================================================
    // ESCAPE HTML
    // =====================================================

    function escapeHTML(value) {

        const div =
            document.createElement("div");

        div.textContent = value;

        return div.innerHTML;
    }


    // =====================================================
    // DEBUG
    // =====================================================

    console.log(
        "CampusConnect Feedback JS Loaded ✅"
    );

});
