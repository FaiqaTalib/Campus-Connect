
/* =========================================================
   CAMPUSCONNECT - REGISTER PAGE
   Real MySQL Registration + Validation + Success Popup
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // ELEMENTS
    // =====================================================

    const registerForm = document.getElementById("registerForm");

    const fullName = document.getElementById("fullName");
    const registerEmail = document.getElementById("registerEmail");
    const studentId = document.getElementById("studentId");
    const accountType = document.getElementById("accountType");
    const registerPassword = document.getElementById("registerPassword");
    const confirmPassword = document.getElementById("confirmPassword");
    const terms = document.getElementById("terms");

    const passwordToggle =
        document.getElementById("passwordToggle");

    const confirmPasswordToggle =
        document.getElementById("confirmPasswordToggle");

    const strengthBar =
        document.getElementById("strengthBar");

    const strengthText =
        document.getElementById("strengthText");

    const registerSubmit =
        document.getElementById("registerSubmit");

    const registerMessage =
        document.getElementById("registerMessage");


    // =====================================================
    // ERROR ELEMENTS
    // =====================================================

    const nameError =
        document.getElementById("nameError");

    const emailError =
        document.getElementById("emailError");

    const accountTypeError =
        document.getElementById("accountTypeError");

    const passwordError =
        document.getElementById("passwordError");

    const confirmPasswordError =
        document.getElementById("confirmPasswordError");

    const termsError =
        document.getElementById("termsError");


    // =====================================================
    // PASSWORD SHOW / HIDE
    // =====================================================

    function setupPasswordToggle(button, input) {

        if (!button || !input) return;

        button.addEventListener("click", () => {

            const icon = button.querySelector("i");

            if (input.type === "password") {

                input.type = "text";

                button.setAttribute(
                    "aria-label",
                    "Hide password"
                );

                if (icon) {
                    icon.classList.remove("fa-eye");
                    icon.classList.add("fa-eye-slash");
                }

            } else {

                input.type = "password";

                button.setAttribute(
                    "aria-label",
                    "Show password"
                );

                if (icon) {
                    icon.classList.remove("fa-eye-slash");
                    icon.classList.add("fa-eye");
                }
            }
        });
    }


    setupPasswordToggle(
        passwordToggle,
        registerPassword
    );

    setupPasswordToggle(
        confirmPasswordToggle,
        confirmPassword
    );


    // =====================================================
    // PASSWORD STRENGTH
    // =====================================================

    function checkPasswordStrength(password) {

        if (!strengthBar || !strengthText) return;

        if (!password) {

            strengthBar.style.width = "0%";

            strengthText.textContent =
                "Password strength";

            return;
        }

        let score = 0;

        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;


        if (score <= 2) {

            strengthBar.style.width = "35%";
            strengthText.textContent = "Weak";

        } else if (score <= 4) {

            strengthBar.style.width = "70%";
            strengthText.textContent = "Medium";

        } else {

            strengthBar.style.width = "100%";
            strengthText.textContent = "Strong";
        }
    }


    if (registerPassword) {

        registerPassword.addEventListener(
            "input",
            () => {
                checkPasswordStrength(
                    registerPassword.value
                );
            }
        );
    }


    // =====================================================
    // ERROR HELPERS
    // =====================================================

    function showError(element, message) {

        if (!element) return;

        element.textContent = message;
        element.style.display = "block";
    }


    function clearError(element) {

        if (!element) return;

        element.textContent = "";
        element.style.display = "none";
    }


    function clearAllErrors() {

        clearError(nameError);
        clearError(emailError);
        clearError(accountTypeError);
        clearError(passwordError);
        clearError(confirmPasswordError);
        clearError(termsError);

        if (registerMessage) {

            registerMessage.textContent = "";
            registerMessage.className =
                "register-message";
        }
    }


    // =====================================================
    // EMAIL VALIDATION
    // =====================================================

    function isValidEmail(email) {

        const pattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return pattern.test(email);
    }


    // =====================================================
    // PASSWORD VALIDATION
    // =====================================================

    function isStrongPassword(password) {

        return (
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            /[0-9]/.test(password)
        );
    }


    // =====================================================
    // HTML SECURITY
    // =====================================================

    function escapeHTML(value) {

        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }


    // =====================================================
    // SUCCESS POPUP
    // =====================================================

    function showSuccessPopup(user) {

        const oldPopup =
            document.getElementById(
                "registrationSuccessPopup"
            );

        if (oldPopup) {
            oldPopup.remove();
        }


        const popup =
            document.createElement("div");

        popup.id =
            "registrationSuccessPopup";


        popup.innerHTML = `

            <div class="success-popup-overlay">

                <div class="success-popup">

                    <button
                        type="button"
                        class="success-popup-close"
                        id="successPopupClose"
                        aria-label="Close">

                        &times;

                    </button>


                    <div class="success-popup-icon">

                        <i class="fa-solid fa-check"></i>

                    </div>


                    <span class="success-popup-badge">

                        REGISTRATION SUCCESSFUL

                    </span>


                    <h2>

                        Welcome to
                        <span>CampusConnect!</span>

                    </h2>


                    <p>

                        Your account has been created
                        successfully.

                    </p>


                    <div class="success-user-info">

                        <div>

                            <strong>Name</strong>

                            <span>
                                ${escapeHTML(user.fullName)}
                            </span>

                        </div>


                        <div>

                            <strong>Email</strong>

                            <span>
                                ${escapeHTML(user.email)}
                            </span>

                        </div>


                        <div>

                            <strong>Account</strong>

                            <span>
                                ${escapeHTML(user.accountType)}
                            </span>

                        </div>

                    </div>


                    <button
                        type="button"
                        class="btn btn-primary success-popup-button"
                        id="successPopupContinue">

                        Continue to Login

                        <i class="fa-solid fa-arrow-right"></i>

                    </button>

                </div>

            </div>
        `;


        document.body.appendChild(popup);


        // =================================================
        // CLOSE POPUP
        // =================================================

        const closeButton =
            document.getElementById(
                "successPopupClose"
            );

        const continueButton =
            document.getElementById(
                "successPopupContinue"
            );


        function closePopup() {
            popup.remove();
        }


        if (closeButton) {

            closeButton.addEventListener(
                "click",
                closePopup
            );
        }


        if (continueButton) {

            continueButton.addEventListener(
                "click",
                () => {

                    window.location.href =
                        "login.html";
                }
            );
        }
    }


    // =====================================================
    // FORM SUBMIT
    // =====================================================

    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();

                clearAllErrors();


                // =========================================
                // GET VALUES
                // =========================================

                const nameValue =
                    fullName.value.trim();

                const emailValue =
                    registerEmail.value
                        .trim()
                        .toLowerCase();

                const studentIdValue =
                    studentId
                        ? studentId.value.trim()
                        : "";

                const accountTypeValue =
                    accountType.value;

                const passwordValue =
                    registerPassword.value;

                const confirmPasswordValue =
                    confirmPassword.value;


                let isValid = true;


                // =========================================
                // NAME
                // =========================================

                if (!nameValue) {

                    showError(
                        nameError,
                        "Please enter your full name."
                    );

                    isValid = false;

                } else if (nameValue.length < 3) {

                    showError(
                        nameError,
                        "Name must contain at least 3 characters."
                    );

                    isValid = false;
                }


                // =========================================
                // EMAIL
                // =========================================

                if (!emailValue) {

                    showError(
                        emailError,
                        "Please enter your email address."
                    );

                    isValid = false;

                } else if (!isValidEmail(emailValue)) {

                    showError(
                        emailError,
                        "Please enter a valid email address."
                    );

                    isValid = false;
                }


                // =========================================
                // ACCOUNT TYPE
                // =========================================

                if (!accountTypeValue) {

                    showError(
                        accountTypeError,
                        "Please select an account type."
                    );

                    isValid = false;
                }


                // =========================================
                // PASSWORD
                // =========================================

                if (!passwordValue) {

                    showError(
                        passwordError,
                        "Please create a password."
                    );

                    isValid = false;

                } else if (
                    !isStrongPassword(passwordValue)
                ) {

                    showError(
                        passwordError,
                        "Password must be at least 8 characters and include uppercase, lowercase and a number."
                    );

                    isValid = false;
                }


                // =========================================
                // CONFIRM PASSWORD
                // =========================================

                if (!confirmPasswordValue) {

                    showError(
                        confirmPasswordError,
                        "Please confirm your password."
                    );

                    isValid = false;

                } else if (
                    passwordValue !==
                    confirmPasswordValue
                ) {

                    showError(
                        confirmPasswordError,
                        "Passwords do not match."
                    );

                    isValid = false;
                }


                // =========================================
                // TERMS
                // =========================================

                if (!terms || !terms.checked) {

                    showError(
                        termsError,
                        "You must agree to the Terms & Conditions."
                    );

                    isValid = false;
                }


                // =========================================
                // INVALID
                // =========================================

                if (!isValid) {

                    if (registerMessage) {

                        registerMessage.textContent =
                            "Please correct the highlighted fields.";

                        registerMessage.className =
                            "register-message error";
                    }

                    return;
                }


                // =========================================
                // BUTTON LOADING
                // =========================================

                if (registerSubmit) {

                    registerSubmit.disabled = true;

                    registerSubmit.innerHTML = `
                        <span>
                            Creating Account...
                        </span>

                        <i class="fa-solid fa-spinner fa-spin"></i>
                    `;
                }


                // =========================================
                // SEND DATA TO PHP + MYSQL
                // =========================================

                try {

                    const formData =
                        new FormData();

                    formData.append(
                        "fullName",
                        nameValue
                    );

                    formData.append(
                        "email",
                        emailValue
                    );

                    formData.append(
                        "studentId",
                        studentIdValue
                    );

                    formData.append(
                        "accountType",
                        accountTypeValue
                    );

                    formData.append(
                        "password",
                        passwordValue
                    );


                    const response =
                        await fetch(
                            "../backend/auth/register.php",
                            {
                                method: "POST",
                                body: formData
                            }
                        );


                    // =====================================
                    // RESPONSE
                    // =====================================

                    const data =
                        await response.json();


                    // =====================================
                    // PHP ERROR
                    // =====================================

                    if (!response.ok || !data.success) {

                        if (
                            data.field === "email"
                        ) {

                            showError(
                                emailError,
                                data.message
                            );

                        } else {

                            if (registerMessage) {

                                registerMessage.textContent =
                                    data.message ||
                                    "Registration failed. Please try again.";

                                registerMessage.className =
                                    "register-message error";
                            }
                        }

                        return;
                    }


                    // =====================================
                    // SUCCESS
                    // =====================================

                    if (registerMessage) {

                        registerMessage.textContent =
                            "Registration successful!";

                        registerMessage.className =
                            "register-message success";
                    }


                    // =====================================
                    // SUCCESS POPUP
                    // =====================================

                    showSuccessPopup({

                        fullName:
                            data.user?.fullName ||
                            nameValue,

                        email:
                            data.user?.email ||
                            emailValue,

                        accountType:
                            data.user?.accountType ||
                            accountTypeValue
                    });


                    // =====================================
                    // RESET FORM
                    // =====================================

                    registerForm.reset();


                    if (strengthBar) {

                        strengthBar.style.width =
                            "0%";
                    }


                    if (strengthText) {

                        strengthText.textContent =
                            "Password strength";
                    }


                    console.log(
                        "CampusConnect: User registered in MySQL successfully."
                    );


                } catch (error) {

                    console.error(
                        "Registration Error:",
                        error
                    );


                    if (registerMessage) {

                        registerMessage.textContent =
                            "Unable to connect to the server. Make sure PHP/XAMPP is running.";

                        registerMessage.className =
                            "register-message error";
                    }

                } finally {

                    // =====================================
                    // RESTORE BUTTON
                    // =====================================

                    if (registerSubmit) {

                        registerSubmit.disabled = false;

                        registerSubmit.innerHTML = `
                            <span>
                                Create Account
                            </span>

                            <i class="fa-solid fa-arrow-right"></i>
                        `;
                    }
                }
            }
        );
    }


    // =====================================================
    // JS LOADED TEST
    // =====================================================

    console.log(
        "CampusConnect register.js loaded successfully."
    );

});


