
/* =========================================================
   CAMPUSCONNECT
   AUTHENTICATION JAVASCRIPT
   LOGIN + SIGNUP
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const loginForm =
        document.getElementById("loginForm");

    const registerForm =
        document.getElementById("registerForm");

    const loginError =
        document.getElementById("loginError");

    const registerError =
        document.getElementById("registerError");

    const registerSuccess =
        document.getElementById("registerSuccess");


    /* =====================================================
       HELPER FUNCTIONS
    ===================================================== */

    function showMessage(element, message) {

        if (!element) return;

        element.textContent = message;
        element.classList.add("show");

    }


    function hideMessage(element) {

        if (!element) return;

        element.textContent = "";
        element.classList.remove("show");

    }


    function getUsers() {

        return JSON.parse(
            localStorage.getItem("campusConnectUsers")
        ) || [];

    }


    function saveUsers(users) {

        localStorage.setItem(
            "campusConnectUsers",
            JSON.stringify(users)
        );

    }


    /* =====================================================
       SIGNUP
    ===================================================== */

    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();

                hideMessage(registerError);
                hideMessage(registerSuccess);


                /* -----------------------------------------
                   GET VALUES
                ----------------------------------------- */

                const name =
                    document.getElementById("name")?.value.trim();

                const email =
                    document.getElementById("email")?.value.trim();

                const password =
                    document.getElementById("password")?.value;

                const confirmPassword =
                    document.getElementById("confirmPassword")?.value;


                /* -----------------------------------------
                   VALIDATION
                ----------------------------------------- */

                if (
                    !name ||
                    !email ||
                    !password ||
                    !confirmPassword
                ) {

                    showMessage(
                        registerError,
                        "Please fill in all required fields."
                    );

                    return;

                }


                const emailPattern =
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


                if (!emailPattern.test(email)) {

                    showMessage(
                        registerError,
                        "Please enter a valid email address."
                    );

                    return;

                }


                if (password.length < 8) {

                    showMessage(
                        registerError,
                        "Password must contain at least 8 characters."
                    );

                    return;

                }


                if (password !== confirmPassword) {

                    showMessage(
                        registerError,
                        "Passwords do not match."
                    );

                    return;

                }


                /* -----------------------------------------
                   CHECK EXISTING USER
                ----------------------------------------- */

                const users = getUsers();

                const existingUser =
                    users.find(
                        user =>
                            user.email.toLowerCase() ===
                            email.toLowerCase()
                    );


                if (existingUser) {

                    showMessage(
                        registerError,
                        "An account with this email already exists."
                    );

                    return;

                }


                /* -----------------------------------------
                   CREATE USER
                ----------------------------------------- */

                const newUser = {

                    id:
                        "USR-" +
                        Date.now(),

                    name,

                    email,

                    password,

                    role:
                        "student",

                    createdAt:
                        new Date().toISOString()

                };


                users.push(newUser);

                saveUsers(users);


                /* -----------------------------------------
                   SUCCESS
                ----------------------------------------- */

                showMessage(
                    registerSuccess,
                    "Account created successfully! Redirecting to login..."
                );


                registerForm.reset();


                setTimeout(() => {

                    window.location.href =
                        "login.html";

                }, 1500);

            }
        );

    }


    /* =====================================================
       LOGIN
    ===================================================== */

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();

                hideMessage(loginError);


                /* -----------------------------------------
                   GET VALUES
                ----------------------------------------- */

                const email =
                    document.getElementById("email")?.value.trim();

                const password =
                    document.getElementById("password")?.value;


                /* -----------------------------------------
                   VALIDATION
                ----------------------------------------- */

                if (!email || !password) {

                    showMessage(
                        loginError,
                        "Please enter your email and password."
                    );

                    return;

                }


                /* -----------------------------------------
                   FIND USER
                ----------------------------------------- */

                const users = getUsers();

                const user =
                    users.find(
                        account =>
                            account.email.toLowerCase() ===
                            email.toLowerCase() &&
                            account.password === password
                    );


                /* -----------------------------------------
                   INVALID LOGIN
                ----------------------------------------- */

                if (!user) {

                    showMessage(
                        loginError,
                        "Invalid email or password."
                    );

                    return;

                }


                /* -----------------------------------------
                   CREATE SESSION
                ----------------------------------------- */

                const sessionUser = {

                    id: user.id,

                    name: user.name,

                    email: user.email,

                    role: user.role

                };


                localStorage.setItem(
                    "campusConnectCurrentUser",
                    JSON.stringify(sessionUser)
                );


                localStorage.setItem(
                    "campusConnectLoggedIn",
                    "true"
                );


                /* -----------------------------------------
                   REDIRECT
                ----------------------------------------- */

                window.location.href =
                    "dashboard.html";

            }
        );

    }


    /* =====================================================
       SHOW / HIDE PASSWORD
    ===================================================== */

    const passwordToggleButtons =
        document.querySelectorAll(
            "[data-password-toggle]"
        );


    passwordToggleButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const targetId =
                    button.getAttribute(
                        "data-password-toggle"
                    );

                const input =
                    document.getElementById(targetId);

                if (!input) return;


                if (input.type === "password") {

                    input.type = "text";

                    const icon =
                        button.querySelector("i");

                    if (icon) {

                        icon.classList.remove(
                            "fa-eye"
                        );

                        icon.classList.add(
                            "fa-eye-slash"
                        );

                    }

                } else {

                    input.type = "password";

                    const icon =
                        button.querySelector("i");

                    if (icon) {

                        icon.classList.remove(
                            "fa-eye-slash"
                        );

                        icon.classList.add(
                            "fa-eye"
                        );

                    }

                }

            }
        );

    });


    /* =====================================================
       PASSWORD STRENGTH
    ===================================================== */

    const passwordInput =
        document.getElementById("password");

    const passwordStrength =
        document.getElementById("passwordStrength");


    if (passwordInput && passwordStrength) {

        passwordInput.addEventListener(
            "input",
            () => {

                const password =
                    passwordInput.value;

                let strength = 0;


                if (password.length >= 8) {
                    strength++;
                }

                if (/[A-Z]/.test(password)) {
                    strength++;
                }

                if (/[0-9]/.test(password)) {
                    strength++;
                }

                if (/[^A-Za-z0-9]/.test(password)) {
                    strength++;
                }


                passwordStrength.className =
                    "password-strength";


                if (!password) {

                    passwordStrength.textContent =
                        "";

                    return;

                }


                if (strength <= 1) {

                    passwordStrength.classList.add(
                        "weak"
                    );

                    passwordStrength.textContent =
                        "Weak password";

                } else if (strength <= 3) {

                    passwordStrength.classList.add(
                        "medium"
                    );

                    passwordStrength.textContent =
                        "Medium password";

                } else {

                    passwordStrength.classList.add(
                        "strong"
                    );

                    passwordStrength.textContent =
                        "Strong password";

                }

            }
        );

    }


    /* =====================================================
       CLEAR ERRORS WHILE TYPING
    ===================================================== */

    document
        .querySelectorAll(
            "input"
        )
        .forEach(input => {

            input.addEventListener(
                "input",
                () => {

                    hideMessage(loginError);
                    hideMessage(registerError);

                }
            );

        });

});


