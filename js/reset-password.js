/* =========================================================
   CAMPUSCONNECT - RESET PASSWORD
   Password Validation + Update
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       ELEMENTS
    ====================================================== */

    const form =
        document.getElementById("resetPasswordForm");

    const newPassword =
        document.getElementById("newPassword");

    const confirmPassword =
        document.getElementById("confirmPassword");

    const newPasswordError =
        document.getElementById("newPasswordError");

    const confirmPasswordError =
        document.getElementById("confirmPasswordError");

    const resetMessage =
        document.getElementById("resetMessage");

    const resetSubmit =
        document.getElementById("resetSubmit");

    const strengthProgress =
        document.getElementById("strengthProgress");

    const strengthText =
        document.getElementById("strengthText");


    if (!form) {
        return;
    }


    /* =====================================================
       PASSWORD REQUIREMENTS
    ====================================================== */

    const lengthRequirement =
        document.getElementById("lengthRequirement");

    const uppercaseRequirement =
        document.getElementById("uppercaseRequirement");

    const numberRequirement =
        document.getElementById("numberRequirement");

    const specialRequirement =
        document.getElementById("specialRequirement");


    /* =====================================================
       SHOW / HIDE PASSWORD
    ====================================================== */

    function setupPasswordToggle(buttonId, inputId) {

        const button =
            document.getElementById(buttonId);

        const input =
            document.getElementById(inputId);

        if (!button || !input) {
            return;
        }


        button.addEventListener("click", () => {

            if (input.type === "password") {

                input.type = "text";

                button.innerHTML =
                    '<i class="fa-regular fa-eye-slash"></i>';

                button.setAttribute(
                    "aria-label",
                    "Hide password"
                );

            } else {

                input.type = "password";

                button.innerHTML =
                    '<i class="fa-regular fa-eye"></i>';

                button.setAttribute(
                    "aria-label",
                    "Show password"
                );

            }

        });

    }


    setupPasswordToggle(
        "newPasswordToggle",
        "newPassword"
    );


    setupPasswordToggle(
        "confirmPasswordToggle",
        "confirmPassword"
    );


    /* =====================================================
       PASSWORD CHECK
    ====================================================== */

    function checkPassword(password) {

        return {

            length:
                password.length >= 8,

            uppercase:
                /[A-Z]/.test(password),

            number:
                /[0-9]/.test(password),

            special:
                /[^A-Za-z0-9]/.test(password)

        };

    }


    /* =====================================================
       UPDATE REQUIREMENT UI
    ====================================================== */

    function updateRequirement(element, valid) {

        if (!element) {
            return;
        }

        if (valid) {

            element.classList.add("valid");

        } else {

            element.classList.remove("valid");

        }

    }


    /* =====================================================
       PASSWORD STRENGTH
    ====================================================== */

    function updatePasswordStrength() {

        const password =
            newPassword.value;

        const checks =
            checkPassword(password);


        updateRequirement(
            lengthRequirement,
            checks.length
        );

        updateRequirement(
            uppercaseRequirement,
            checks.uppercase
        );

        updateRequirement(
            numberRequirement,
            checks.number
        );

        updateRequirement(
            specialRequirement,
            checks.special
        );


        let score = 0;

        if (checks.length) score++;

        if (checks.uppercase) score++;

        if (checks.number) score++;

        if (checks.special) score++;


        if (!password) {

            strengthProgress.style.width = "0%";

            strengthText.textContent =
                "Password strength";

            return;

        }


        if (score === 1) {

            strengthProgress.style.width = "25%";

            strengthText.textContent =
                "Weak password";

        }

        else if (score === 2) {

            strengthProgress.style.width = "50%";

            strengthText.textContent =
                "Fair password";

        }

        else if (score === 3) {

            strengthProgress.style.width = "75%";

            strengthText.textContent =
                "Good password";

        }

        else {

            strengthProgress.style.width = "100%";

            strengthText.textContent =
                "Strong password";

        }

    }


    newPassword.addEventListener(
        "input",
        updatePasswordStrength
    );


    /* =====================================================
       CLEAR ERRORS
    ====================================================== */

    function clearErrors() {

        newPasswordError.textContent = "";

        confirmPasswordError.textContent = "";

        newPassword.classList.remove(
            "input-error"
        );

        confirmPassword.classList.remove(
            "input-error"
        );

    }


    /* =====================================================
       SHOW MESSAGE
    ====================================================== */

    function showMessage(text, type) {

        resetMessage.textContent =
            text;

        resetMessage.className =
            "reset-message " + type;

    }


    /* =====================================================
       FORM SUBMIT
    ====================================================== */

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        clearErrors();

        resetMessage.className =
            "reset-message";

        const password =
            newPassword.value.trim();

        const confirm =
            confirmPassword.value.trim();


        /* =================================================
           PASSWORD VALIDATION
        ================================================== */

        const checks =
            checkPassword(password);


        if (!password) {

            newPasswordError.textContent =
                "Please enter a new password.";

            newPassword.classList.add(
                "input-error"
            );

            newPassword.focus();

            return;

        }


        if (
            !checks.length ||
            !checks.uppercase ||
            !checks.number ||
            !checks.special
        ) {

            newPasswordError.textContent =
                "Please meet all password requirements.";

            newPassword.classList.add(
                "input-error"
            );

            newPassword.focus();

            return;

        }


        /* =================================================
           CONFIRM PASSWORD
        ================================================== */

        if (!confirm) {

            confirmPasswordError.textContent =
                "Please confirm your new password.";

            confirmPassword.classList.add(
                "input-error"
            );

            confirmPassword.focus();

            return;

        }


        if (password !== confirm) {

            confirmPasswordError.textContent =
                "Passwords do not match.";

            confirmPassword.classList.add(
                "input-error"
            );

            confirmPassword.focus();

            return;

        }


        /* =================================================
           LOADING
        ================================================== */

        resetSubmit.disabled = true;

        resetSubmit.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Updating...';


        /* =================================================
           UPDATE PASSWORD
        ================================================== */

        setTimeout(() => {


            let users = [];

            try {

                users =
                    JSON.parse(
                        localStorage.getItem(
                            "campusConnectUsers"
                        )
                    ) || [];

            } catch (error) {

                users = [];

            }


            /*
             * Email saved by Forgot Password
             */

            const resetEmail =
                localStorage.getItem(
                    "campusConnectResetEmail"
                );


            let updated = false;


            /* =================================================
               UPDATE REGISTERED USER
            ================================================== */

            if (
                Array.isArray(users) &&
                resetEmail
            ) {

                users =
                    users.map(user => {

                        if (
                            user.email &&
                            user.email.toLowerCase() ===
                            resetEmail.toLowerCase()
                        ) {

                            updated = true;

                            return {
                                ...user,
                                password: password
                            };

                        }

                        return user;

                    });


                if (updated) {

                    localStorage.setItem(
                        "campusConnectUsers",
                        JSON.stringify(users)
                    );

                }

            }


            /* =================================================
               UPDATE CURRENT USER
            ================================================== */

            const currentUser =
                JSON.parse(
                    localStorage.getItem(
                        "campusConnectUser"
                    )
                );


            if (
                currentUser &&
                resetEmail &&
                currentUser.email &&
                currentUser.email.toLowerCase() ===
                resetEmail.toLowerCase()
            ) {

                currentUser.password =
                    password;

                localStorage.setItem(
                    "campusConnectUser",
                    JSON.stringify(currentUser)
                );

                updated = true;

            }


            /* =================================================
               SUCCESS
            ================================================== */

            showMessage(
                "Your password has been successfully updated. Redirecting to login...",
                "success"
            );


            resetSubmit.innerHTML =
                '<i class="fa-solid fa-check"></i> Password Updated';


            /*
             * Remove temporary reset email
             */

            localStorage.removeItem(
                "campusConnectResetEmail"
            );


            /*
             * Redirect to login
             */

            setTimeout(() => {

                window.location.href =
                    "login.html";

            }, 2000);


        }, 1200);

    });


    /* =====================================================
       CONFIRM PASSWORD LIVE CHECK
    ====================================================== */

    confirmPassword.addEventListener(
        "input",
        () => {

            confirmPasswordError.textContent = "";

            confirmPassword.classList.remove(
                "input-error"
            );


            if (
                confirmPassword.value &&
                confirmPassword.value !==
                newPassword.value
            ) {

                confirmPasswordError.textContent =
                    "Passwords do not match.";

            }

        }
    );

});
