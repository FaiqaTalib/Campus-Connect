
/* =========================================================
   CAMPUSCONNECT - LOGIN PAGE

   REAL PHP + MYSQL LOGIN
   Validation + Password Toggle
   Premium Success Popup
   Dashboard Session Integration
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // ELEMENTS
    // =====================================================

    const loginForm =
        document.getElementById("loginForm");

    const loginEmail =
        document.getElementById("loginEmail");

    const loginPassword =
        document.getElementById("loginPassword");

    const passwordToggle =
        document.getElementById("passwordToggle");

    const loginSubmit =
        document.getElementById("loginSubmit");

    const loginMessage =
        document.getElementById("loginMessage");

    const emailError =
        document.getElementById("emailError");

    const passwordError =
        document.getElementById("passwordError");

    const rememberMe =
        document.getElementById("rememberMe");


    // =====================================================
    // PASSWORD SHOW / HIDE
    // =====================================================

    if (passwordToggle && loginPassword) {

        passwordToggle.addEventListener("click", () => {

            const icon =
                passwordToggle.querySelector("i");

            if (loginPassword.type === "password") {

                loginPassword.type = "text";

                passwordToggle.setAttribute(
                    "aria-label",
                    "Hide password"
                );

                if (icon) {
                    icon.classList.remove("fa-eye");
                    icon.classList.add("fa-eye-slash");
                }

            } else {

                loginPassword.type = "password";

                passwordToggle.setAttribute(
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


    // =====================================================
    // ERROR FUNCTIONS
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

        clearError(emailError);
        clearError(passwordError);

        if (loginMessage) {

            loginMessage.textContent = "";

            loginMessage.className =
                "login-message";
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
    // PREMIUM LOGIN SUCCESS POPUP
    // =====================================================

    function showLoginSuccessPopup(user) {

        const oldPopup =
            document.getElementById(
                "loginSuccessPopup"
            );

        if (oldPopup) {
            oldPopup.remove();
        }


        const popup =
            document.createElement("div");

        popup.id =
            "loginSuccessPopup";


        popup.innerHTML = `

            <div class="login-popup-overlay">

                <div class="login-success-popup">


                    <!-- CLOSE BUTTON -->

                    <button
                        type="button"
                        class="login-popup-close"
                        id="loginPopupClose"
                        aria-label="Close">

                        &times;

                    </button>


                    <!-- SUCCESS ICON -->

                    <div class="login-success-icon">

                        <div class="success-icon-ring">

                            <i class="fa-solid fa-check"></i>

                        </div>

                    </div>


                    <!-- BADGE -->

                    <span class="login-success-badge">

                        <i class="fa-solid fa-shield-halved"></i>

                        LOGIN SUCCESSFUL

                    </span>


                    <!-- HEADING -->

                    <h2>

                        Welcome Back,

                        <span>
                            ${escapeHTML(user.fullName)}
                        </span>

                    </h2>


                    <!-- MESSAGE -->

                    <p class="login-success-text">

                        You have successfully signed in
                        to your CampusConnect account.

                    </p>


                    <!-- USER CARD -->

                    <div class="login-user-card">


                        <div class="login-user-avatar">

                            ${
                                user.profileImage
                                ?
                                `<img
                                    src="${escapeHTML(user.profileImage)}"
                                    alt="Profile">`
                                :
                                `<i class="fa-solid fa-user"></i>`
                            }

                        </div>


                        <div class="login-user-details">

                            <strong>
                                ${escapeHTML(user.fullName)}
                            </strong>

                            <span>
                                ${escapeHTML(user.email)}
                            </span>

                        </div>


                        <div class="login-user-status">

                            <i class="fa-solid fa-circle-check"></i>

                            Active

                        </div>

                    </div>


                    <!-- CONTINUE BUTTON -->

                    <button
                        type="button"
                        class="btn btn-primary login-popup-button"
                        id="loginPopupContinue">

                        Continue to Dashboard

                        <i class="fa-solid fa-arrow-right"></i>

                    </button>


                    <!-- SECURITY -->

                    <div class="login-popup-secure">

                        <i class="fa-solid fa-lock"></i>

                        Secure CampusConnect Session

                    </div>


                </div>

            </div>
        `;


        document.body.appendChild(popup);


        // =================================================
        // CLOSE POPUP
        // =================================================

        const closeButton =
            document.getElementById(
                "loginPopupClose"
            );


        const continueButton =
            document.getElementById(
                "loginPopupContinue"
            );


        if (closeButton) {

            closeButton.addEventListener(
                "click",
                () => {

                    popup.remove();

                }
            );
        }


        // =================================================
        // CONTINUE TO DASHBOARD
        // =================================================

        if (continueButton) {

            continueButton.addEventListener(
                "click",
                () => {

                    window.location.href =
                        "dashboard.html";

                }
            );
        }
    }


    // =====================================================
    // LOGIN FORM
    // =====================================================

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            async function (event) {

                event.preventDefault();

                clearAllErrors();


                // =========================================
                // GET VALUES
                // =========================================

                const emailValue =
                    loginEmail
                        ? loginEmail.value
                            .trim()
                            .toLowerCase()
                        : "";


                const passwordValue =
                    loginPassword
                        ? loginPassword.value
                        : "";


                let isValid = true;


                // =========================================
                // EMAIL VALIDATION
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
                // PASSWORD VALIDATION
                // =========================================

                if (!passwordValue) {

                    showError(
                        passwordError,
                        "Please enter your password."
                    );

                    isValid = false;
                }


                // =========================================
                // STOP IF INVALID
                // =========================================

                if (!isValid) {

                    if (loginMessage) {

                        loginMessage.textContent =
                            "Please correct the highlighted fields.";

                        loginMessage.className =
                            "login-message error";
                    }

                    return;
                }


                // =========================================
                // BUTTON LOADING
                // =========================================

                if (loginSubmit) {

                    loginSubmit.disabled = true;

                    loginSubmit.innerHTML = `

                        <span>
                            Signing In...
                        </span>

                        <i class="fa-solid fa-spinner fa-spin"></i>

                    `;
                }


                // =========================================
                // SEND LOGIN DATA TO PHP
                // =========================================

                try {

                    const formData =
                        new FormData();

                    formData.append(
                        "email",
                        emailValue
                    );

                    formData.append(
                        "password",
                        passwordValue
                    );


                    // =====================================
                    // PHP REQUEST
                    // =====================================

                    const response =
                        await fetch(
                            "../backend/auth/login.php",
                            {
                                method: "POST",
                                body: formData
                            }
                        );


                    // =====================================
                    // GET RESPONSE
                    // =====================================

                    const data =
                        await response.json();


                    console.log(
                        "Login API Response:",
                        data
                    );


                    // =====================================
                    // LOGIN FAILED
                    // =====================================

                    if (!response.ok || !data.success) {


                        if (data.field === "email") {

                            showError(
                                emailError,
                                data.message
                            );

                        } else if (
                            data.field === "password"
                        ) {

                            showError(
                                passwordError,
                                data.message
                            );

                        } else {

                            if (loginMessage) {

                                loginMessage.innerHTML = `

                                    <i class="fa-solid fa-circle-exclamation"></i>

                                    ${
                                        data.message ||
                                        "Login failed. Please try again."
                                    }

                                `;

                                loginMessage.className =
                                    "login-message error";
                            }
                        }

                        return;
                    }


                    // =====================================
                    // USER FROM MYSQL
                    // =====================================

                    const user =
                        data.user;


                    // =====================================
                    // CURRENT USER SESSION
                    // =====================================

                    const currentUser = {

                        id:
                            user.id || null,

                        name:
                            user.fullName ||
                            "Student",

                        fullName:
                            user.fullName ||
                            "Student",

                        email:
                            user.email ||
                            emailValue,

                        accountType:
                            user.accountType ||
                            "Student",

                        profileImage:
                            user.profileImage ||
                            "",

                        phone:
                            user.phone ||
                            "",

                        bio:
                            user.bio ||
                            "",

                        createdAt:
                            user.createdAt ||
                            null
                    };


                    // =====================================
                    // SAVE CURRENT USER
                    // =====================================

                    localStorage.setItem(
                        "campusConnectUser",
                        JSON.stringify(currentUser)
                    );


                    localStorage.setItem(
                        "campusConnectCurrentUser",
                        JSON.stringify(currentUser)
                    );


                    // =====================================
                    // LOGIN STATUS
                    // =====================================

                    localStorage.setItem(
                        "campusConnectLoggedIn",
                        "true"
                    );


                    // =====================================
                    // LOGIN TIME
                    // =====================================

                    localStorage.setItem(
                        "campusConnectLoginTime",
                        new Date().toISOString()
                    );


                    // =====================================
                    // REMEMBER ME
                    // =====================================

                    if (
                        rememberMe &&
                        rememberMe.checked
                    ) {

                        localStorage.setItem(
                            "campusConnectRememberMe",
                            "true"
                        );

                    } else {

                        localStorage.removeItem(
                            "campusConnectRememberMe"
                        );
                    }


                    // =====================================
                    // SUCCESS MESSAGE
                    // =====================================

                    if (loginMessage) {

                        loginMessage.innerHTML = `

                            <i class="fa-solid fa-circle-check"></i>

                            Login successful!

                        `;

                        loginMessage.className =
                            "login-message success";
                    }


                    // =====================================
                    // SUCCESS POPUP
                    // =====================================

                    showLoginSuccessPopup(
                        currentUser
                    );


                    console.log(
                        "CampusConnect: Real MySQL login successful.",
                        currentUser
                    );


                } catch (error) {

                    console.error(
                        "Login Error:",
                        error
                    );


                    // =====================================
                    // SERVER CONNECTION ERROR
                    // =====================================

                    if (loginMessage) {

                        loginMessage.innerHTML = `

                            <i class="fa-solid fa-triangle-exclamation"></i>

                            Unable to connect to the server.
                            Make sure XAMPP Apache and MySQL are running.

                        `;

                        loginMessage.className =
                            "login-message error";
                    }


                } finally {

                    // =====================================
                    // RESTORE BUTTON
                    // =====================================

                    if (loginSubmit) {

                        loginSubmit.disabled = false;

                        loginSubmit.innerHTML = `

                            <span>
                                Sign In
                            </span>

                            <i class="fa-solid fa-arrow-right"></i>

                        `;
                    }
                }
            }
        );
    }


    // =====================================================
    // FORGOT PASSWORD
    // =====================================================

    const forgotPassword =
        document.querySelector(
            ".forgot-password"
        );


    if (forgotPassword) {

        forgotPassword.addEventListener(
            "click",
            (event) => {

                event.preventDefault();

                window.location.href =
                    "forgot-password.html";

            }
        );
    }


    // =====================================================
    // LOAD SAVED EMAIL
    // =====================================================

    const savedRemember =
        localStorage.getItem(
            "campusConnectRememberMe"
        );


    if (
        savedRemember === "true" &&
        rememberMe &&
        loginEmail
    ) {

        const savedUser =
            localStorage.getItem(
                "campusConnectCurrentUser"
            );


        if (savedUser) {

            try {

                const user =
                    JSON.parse(savedUser);

                loginEmail.value =
                    user.email || "";

                rememberMe.checked =
                    true;

            } catch (error) {

                console.error(
                    "Unable to load saved login:",
                    error
                );
            }
        }
    }


    // =====================================================
    // JS LOADED TEST
    // =====================================================

    console.log(
        "CampusConnect real MySQL login.js loaded successfully."
    );

});


