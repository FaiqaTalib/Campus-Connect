/* =========================================================
   CAMPUSCONNECT - FORGOT PASSWORD
   Password Recovery + Validation
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("forgotPasswordForm");
    const emailInput = document.getElementById("forgotEmail");
    const emailError = document.getElementById("forgotEmailError");
    const message = document.getElementById("forgotMessage");
    const submitBtn = document.getElementById("forgotSubmit");

    if (!form || !emailInput || !submitBtn) {
        return;
    }


    /* =====================================================
       SHOW MESSAGE
    ====================================================== */

    function showMessage(text, type) {

        message.textContent = text;

        message.className = "forgot-message " + type;

    }


    /* =====================================================
       CLEAR MESSAGE
    ====================================================== */

    function clearMessage() {

        message.textContent = "";
        message.className = "forgot-message";

    }


    /* =====================================================
       EMAIL VALIDATION
    ====================================================== */

    function validateEmail() {

        const email = emailInput.value.trim();

        emailError.textContent = "";

        emailInput.classList.remove("input-error");

        if (!email) {

            emailError.textContent =
                "Please enter your email address.";

            emailInput.classList.add("input-error");

            return false;
        }


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            emailError.textContent =
                "Please enter a valid email address.";

            emailInput.classList.add("input-error");

            return false;
        }

        return true;
    }


    /* =====================================================
       CLEAR ERROR WHILE TYPING
    ====================================================== */

    emailInput.addEventListener("input", () => {

        emailError.textContent = "";

        emailInput.classList.remove("input-error");

        clearMessage();

    });


    /* =====================================================
       FORM SUBMIT
    ====================================================== */

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        clearMessage();


        if (!validateEmail()) {

            emailInput.focus();

            return;
        }


        const email =
            emailInput.value.trim().toLowerCase();


        /* Disable button */

        submitBtn.disabled = true;

        submitBtn.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';


        /* Simulate password recovery */

        setTimeout(() => {

            /*
             * Check registered users
             */

            let users = [];

            try {

                users =
                    JSON.parse(
                        localStorage.getItem("campusConnectUsers")
                    ) || [];

            } catch (error) {

                users = [];

            }


            /*
             * Also check current logged-in user
             */

            const currentUser =
                JSON.parse(
                    localStorage.getItem("campusConnectUser")
                );


            let userExists = false;


            if (Array.isArray(users)) {

                userExists =
                    users.some(user =>
                        user.email &&
                        user.email.toLowerCase() === email
                    );

            }


            if (
                currentUser &&
                currentUser.email &&
                currentUser.email.toLowerCase() === email
            ) {

                userExists = true;

            }


            /* =================================================
               USER FOUND
            ================================================== */

            if (userExists) {

                showMessage(
                    "Password reset link has been sent to your email address.",
                    "success"
                );


                submitBtn.innerHTML =
                    '<i class="fa-solid fa-check"></i> Link Sent';


                /*
                 * Save temporary reset email
                 */

                localStorage.setItem(
                    "campusConnectResetEmail",
                    email
                );


                /*
                 * Redirect after 2 seconds
                 */

                setTimeout(() => {

                    window.location.href =
                        "reset-password.html";

                }, 2000);


            }


            /* =================================================
               USER NOT FOUND
            ================================================== */

            else {

                showMessage(
                    "No CampusConnect account was found with this email address.",
                    "error"
                );


                submitBtn.disabled = false;

                submitBtn.innerHTML =
                    '<span>Send Reset Link</span>' +
                    '<i class="fa-solid fa-arrow-right"></i>';

            }

        }, 1200);

    });

});
