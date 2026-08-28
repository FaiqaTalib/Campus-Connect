/* =========================================================
   CAMPUSCONNECT - PROFILE.JS
   FINAL MYSQL VERSION
   Profile + Edit + Department + Student ID
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. API PATHS
    ===================================================== */

    const PROFILE_API = "../backend/user/profile.php";
    const UPDATE_PROFILE_API = "../backend/user/update-profile.php";


    /* =====================================================
       2. ELEMENTS
    ===================================================== */

    const editProfileBtn =
        document.getElementById("editProfileBtn");

    const avatarEditBtn =
        document.getElementById("avatarEditBtn");

    const coverEditBtn =
        document.getElementById("coverEditBtn");

    const profileAvatar =
        document.querySelector(".profile-avatar span");

    const profileCover =
        document.querySelector(".profile-cover");

    const profileName =
        document.querySelector(".profile-main-info h1");

    const profileDescription =
        document.querySelector(".profile-main-info p");

    const profileHeading =
        document.querySelector("#overview h2");

    const profileInfo =
        document.querySelectorAll(".info-item strong");

    const profileNavLinks =
        document.querySelectorAll(".profile-nav a");

    const profileSections =
        document.querySelectorAll(".profile-section");


    /* =====================================================
       3. PROFILE DATA
    ===================================================== */

    let profileData = {

        id: "",

        name: "Student",

        email: "",

        phone: "",

        bio: "CampusConnect Student",

        department: "",

        studentId: "",

        accountType: "Student",

        avatar: "",

        cover: "",

        createdAt: "",

        updatedAt: ""

    };


    /* =====================================================
       4. LOGIN SESSION
    ===================================================== */

    let loggedInUser = null;

    try {

        loggedInUser = JSON.parse(
            localStorage.getItem("campusConnectUser")
        );

    } catch (error) {

        console.error(
            "Login session error:",
            error
        );

    }


    /* =====================================================
       5. APPLY LOGIN DATA
    ===================================================== */

    if (loggedInUser) {

        profileData.id =
            loggedInUser.id ||
            loggedInUser.userId ||
            "";

        profileData.name =
            loggedInUser.fullName ||
            loggedInUser.name ||
            "Student";

        profileData.email =
            loggedInUser.email ||
            "";

        profileData.phone =
            loggedInUser.phone ||
            "";

        profileData.bio =
            loggedInUser.bio ||
            "CampusConnect Student";

        profileData.department =
            loggedInUser.department ||
            "";

        profileData.studentId =
            loggedInUser.studentId ||
            "";

        profileData.avatar =
            loggedInUser.profileImage ||
            "";

        profileData.cover =
            loggedInUser.coverImage ||
            "";

        profileData.accountType =
            loggedInUser.accountType ||
            "Student";
    }


    /* =====================================================
       6. LOAD SAVED PROFILE
    ===================================================== */

    try {

        const savedProfile =
            localStorage.getItem(
                "campusConnectProfile"
            );

        if (savedProfile) {

            const parsedProfile =
                JSON.parse(savedProfile);

            profileData = {
                ...profileData,
                ...parsedProfile
            };

        }

    } catch (error) {

        console.error(
            "Saved profile error:",
            error
        );

    }


    /* =====================================================
       7. GET USER ID
    ===================================================== */

    function getUserId() {

        return (
            profileData.id ||
            loggedInUser?.id ||
            loggedInUser?.userId ||
            ""
        );

    }


    /* =====================================================
       8. INITIALS
    ===================================================== */

    function getInitials(name) {

        if (!name) {
            return "ST";
        }

        const words =
            name.trim().split(/\s+/);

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


    /* =====================================================
       9. HTML ESCAPE
    ===================================================== */

    function escapeHTML(value) {

        return String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }


    /* =====================================================
       10. SAVE PROFILE
    ===================================================== */

    function saveProfile() {

        try {

            localStorage.setItem(
                "campusConnectProfile",
                JSON.stringify(profileData)
            );

        } catch (error) {

            console.error(
                "Unable to save profile:",
                error
            );

        }

    }


    /* =====================================================
       11. UPDATE LOGIN SESSION
    ===================================================== */

    function updateLoginSession() {

        try {

            const currentUser =
                JSON.parse(
                    localStorage.getItem(
                        "campusConnectUser"
                    )
                );

            if (!currentUser) {
                return;
            }

            currentUser.id =
                profileData.id ||
                currentUser.id;

            currentUser.fullName =
                profileData.name;

            currentUser.name =
                profileData.name;

            currentUser.email =
                profileData.email;

            currentUser.phone =
                profileData.phone;

            currentUser.bio =
                profileData.bio;

            currentUser.department =
                profileData.department;

            currentUser.studentId =
                profileData.studentId;

            currentUser.profileImage =
                profileData.avatar;

            currentUser.coverImage =
                profileData.cover;

            currentUser.accountType =
                profileData.accountType;


            localStorage.setItem(
                "campusConnectUser",
                JSON.stringify(currentUser)
            );

            localStorage.setItem(
                "campusConnectCurrentUser",
                JSON.stringify(currentUser)
            );

        } catch (error) {

            console.error(
                "Session update error:",
                error
            );

        }

    }


    /* =====================================================
       12. UPDATE PROFILE UI
    ===================================================== */

    function updateProfileUI() {

        const initials =
            getInitials(profileData.name);


        /* NAME */

        if (profileName) {

            profileName.textContent =
                profileData.name ||
                "Student";

        }


        /* DESCRIPTION */

        if (profileDescription) {

            profileDescription.textContent =
                profileData.bio ||
                "CampusConnect Student";

        }


        /* WELCOME */

        if (profileHeading) {

            const firstName =
                (profileData.name || "Student")
                    .trim()
                    .split(/\s+/)[0];

            profileHeading.textContent =
                `Welcome back, ${firstName}`;

        }


        /* PERSONAL INFORMATION */

        if (profileInfo.length >= 4) {

            profileInfo[0].textContent =
                profileData.name ||
                "Not provided";

            profileInfo[1].textContent =
                profileData.email ||
                "Not provided";

            profileInfo[2].textContent =
                profileData.phone ||
                "Not provided";

            profileInfo[3].textContent =
                profileData.accountType ||
                "Student";

        }


        /* AVATAR */

        if (profileAvatar) {

            if (profileData.avatar) {

                profileAvatar.innerHTML = `
                    <img
                        src="${escapeHTML(profileData.avatar)}"
                        alt="Profile Picture"
                    >
                `;

            } else {

                profileAvatar.textContent =
                    initials;

            }

        }


        /* COVER */

        if (profileCover) {

            if (profileData.cover) {

                profileCover.style.backgroundImage =
                    `url("${profileData.cover}")`;

                profileCover.classList.add(
                    "has-cover"
                );

            } else {

                profileCover.style.backgroundImage =
                    "";

                profileCover.classList.remove(
                    "has-cover"
                );

            }

        }


        /* MINI PROFILE */

        const miniName =
            document.querySelector(
                ".profile-mini-name"
            );

        const miniAvatar =
            document.querySelector(
                ".profile-mini-avatar"
            );


        if (miniName) {

            miniName.textContent =
                profileData.name;

        }


        if (miniAvatar) {

            if (profileData.avatar) {

                miniAvatar.innerHTML = `
                    <img
                        src="${escapeHTML(profileData.avatar)}"
                        alt="Profile"
                    >
                `;

            } else {

                miniAvatar.textContent =
                    initials;

            }

        }

    }


    /* =====================================================
       13. LOAD PROFILE FROM MYSQL
    ===================================================== */

    async function loadProfileFromMySQL() {

        const userId =
            getUserId();

        if (!userId) {

            console.warn(
                "User ID not found."
            );

            updateProfileUI();

            return;

        }


        try {

            const response =
                await fetch(
                    `${PROFILE_API}?id=${encodeURIComponent(userId)}`,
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


            console.log(
                "MySQL Profile:",
                result
            );


            if (
                !response.ok ||
                !result.success
            ) {

                throw new Error(
                    result.message ||
                    "Unable to load profile."
                );

            }


            if (result.user) {

                const user =
                    result.user;


                profileData.id =
                    user.id ||
                    profileData.id;

                profileData.name =
                    user.fullName ||
                    profileData.name;

                profileData.email =
                    user.email ||
                    profileData.email;

                profileData.phone =
                    user.phone ||
                    "";

                profileData.bio =
                    user.bio ||
                    "CampusConnect Student";

                profileData.department =
                    user.department ||
                    "";

                profileData.studentId =
                    user.studentId ||
                    "";

                profileData.accountType =
                    user.accountType ||
                    "Student";

                profileData.avatar =
                    user.profileImage ||
                    "";

                profileData.cover =
                    user.coverImage ||
                    "";

                profileData.createdAt =
                    user.createdAt ||
                    "";

                profileData.updatedAt =
                    user.updatedAt ||
                    "";

            }


            saveProfile();

            updateLoginSession();

            updateProfileUI();


            console.log(
                "✓ Profile loaded from MySQL"
            );

        } catch (error) {

            console.error(
                "MySQL profile loading failed:",
                error
            );

            updateProfileUI();

        }

    }


    /* =====================================================
       14. EDIT PROFILE BUTTON
    ===================================================== */

    if (editProfileBtn) {

        editProfileBtn.addEventListener(
            "click",
            openEditProfile
        );

    }


    /* =====================================================
       15. EDIT PROFILE MODAL
    ===================================================== */

    function openEditProfile() {

        const oldModal =
            document.querySelector(
                ".profile-edit-modal"
            );

        if (oldModal) {
            oldModal.remove();
        }


        const modal =
            document.createElement("div");

        modal.className =
            "profile-edit-modal";


        modal.innerHTML = `

            <div class="profile-edit-box">

                <button
                    type="button"
                    class="profile-modal-close"
                    id="closeProfileModal">

                    <i class="fa-solid fa-xmark"></i>

                </button>


                <div class="profile-modal-header">

                    <div class="profile-modal-icon">

                        <i class="fa-solid fa-user-pen"></i>

                    </div>

                    <div>

                        <h2>Edit Profile</h2>

                        <p>
                            Update your personal information
                        </p>

                    </div>

                </div>


                <form id="profileEditForm">


                    <!-- FULL NAME -->

                    <div class="profile-form-group">

                        <label for="editName">
                            Full Name
                        </label>

                        <input
                            type="text"
                            id="editName"
                            value="${escapeHTML(profileData.name)}"
                            required
                        >

                    </div>


                    <!-- EMAIL -->

                    <div class="profile-form-group">

                        <label for="editEmail">
                            Email Address
                        </label>

                        <input
                            type="email"
                            id="editEmail"
                            value="${escapeHTML(profileData.email)}"
                            readonly
                        >

                    </div>


                    <!-- PHONE -->

                    <div class="profile-form-group">

                        <label for="editPhone">
                            Phone Number
                        </label>

                        <input
                            type="text"
                            id="editPhone"
                            value="${escapeHTML(profileData.phone)}"
                            placeholder="Enter phone number"
                        >

                    </div>


                    <!-- DEPARTMENT -->

                    <div class="profile-form-group">

                        <label for="editDepartment">
                            Department
                        </label>

                        <input
                            type="text"
                            id="editDepartment"
                            value="${escapeHTML(profileData.department)}"
                            placeholder="Enter your department"
                        >

                    </div>


                    <!-- STUDENT ID -->

                    <div class="profile-form-group">

                        <label for="editStudentId">
                            Student ID
                        </label>

                        <input
                            type="text"
                            id="editStudentId"
                            value="${escapeHTML(profileData.studentId)}"
                            placeholder="Enter your student ID"
                        >

                    </div>


                    <!-- BIO -->

                    <div class="profile-form-group">

                        <label for="editDescription">
                            About Me
                        </label>

                        <textarea
                            id="editDescription"
                            rows="4"
                            placeholder="Tell us about yourself"
                        >${escapeHTML(profileData.bio)}</textarea>

                    </div>


                    <!-- BUTTONS -->

                    <div class="profile-form-actions">

                        <button
                            type="button"
                            class="btn btn-outline"
                            id="cancelProfileEdit">

                            Cancel

                        </button>


                        <button
                            type="submit"
                            class="btn btn-primary"
                            id="saveProfileBtn">

                            <i class="fa-solid fa-check"></i>

                            <span>
                                Save Changes
                            </span>

                        </button>

                    </div>


                </form>

            </div>

        `;


        document.body.appendChild(modal);


        /* CLOSE */

        document
            .getElementById("closeProfileModal")
            ?.addEventListener(
                "click",
                () => modal.remove()
            );


        /* CANCEL */

        document
            .getElementById("cancelProfileEdit")
            ?.addEventListener(
                "click",
                () => modal.remove()
            );


        /* FORM */

        document
            .getElementById("profileEditForm")
            ?.addEventListener(
                "submit",
                saveEditedProfile
            );


        /* OUTSIDE CLICK */

        modal.addEventListener(
            "click",
            event => {

                if (
                    event.target === modal
                ) {

                    modal.remove();

                }

            }
        );

    }


    /* =====================================================
       16. SAVE EDITED PROFILE
    ===================================================== */

    async function saveEditedProfile(event) {

        event.preventDefault();


        const nameInput =
            document.getElementById(
                "editName"
            );

        const emailInput =
            document.getElementById(
                "editEmail"
            );

        const phoneInput =
            document.getElementById(
                "editPhone"
            );

        const departmentInput =
            document.getElementById(
                "editDepartment"
            );

        const studentIdInput =
            document.getElementById(
                "editStudentId"
            );

        const descriptionInput =
            document.getElementById(
                "editDescription"
            );

        const saveButton =
            document.getElementById(
                "saveProfileBtn"
            );


        const name =
            nameInput.value.trim();

        const email =
            emailInput.value.trim();

        const phone =
            phoneInput.value.trim();

        const department =
            departmentInput.value.trim();

        const studentId =
            studentIdInput.value.trim();

        const bio =
            descriptionInput.value.trim();


        /* =================================================
           VALIDATION
        ================================================= */

        if (!name) {

            showProfileToast(
                "Please enter your full name.",
                "error"
            );

            return;

        }


        if (name.length < 3) {

            showProfileToast(
                "Name must contain at least 3 characters.",
                "error"
            );

            return;

        }


        const userId =
            getUserId();


        if (!userId) {

            showProfileToast(
                "User session not found. Please login again.",
                "error"
            );

            return;

        }


        /* =================================================
           BUTTON LOADING
        ================================================= */

        if (saveButton) {

            saveButton.disabled = true;

            saveButton.innerHTML = `
                <i class="fa-solid fa-spinner fa-spin"></i>
                <span>Saving...</span>
            `;

        }


        try {

            const formData =
                new FormData();


            formData.append(
                "id",
                userId
            );


            formData.append(
                "fullName",
                name
            );


            formData.append(
                "email",
                email
            );


            formData.append(
                "phone",
                phone
            );


            formData.append(
                "bio",
                bio
            );


            /* IMPORTANT */

            formData.append(
                "department",
                department
            );


            formData.append(
                "studentId",
                studentId
            );


            /* =================================================
               SEND TO PHP
            ================================================= */

            const response =
                await fetch(
                    UPDATE_PROFILE_API,
                    {
                        method: "POST",
                        body: formData
                    }
                );


            const result =
                await response.json();


            console.log(
                "Update Profile Response:",
                result
            );


            if (
                !response.ok ||
                !result.success
            ) {

                throw new Error(
                    result.message ||
                    "Profile update failed."
                );

            }


            /* =================================================
               UPDATE LOCAL DATA
            ================================================= */

            profileData.name =
                name;

            profileData.email =
                email;

            profileData.phone =
                phone;

            profileData.bio =
                bio;

            profileData.department =
                department;

            profileData.studentId =
                studentId;


            /* =================================================
               MYSQL USER
            ================================================= */

            if (result.user) {

                const user =
                    result.user;


                profileData.id =
                    user.id ||
                    profileData.id;

                profileData.name =
                    user.fullName ||
                    profileData.name;

                profileData.email =
                    user.email ||
                    profileData.email;

                profileData.phone =
                    user.phone ||
                    profileData.phone;

                profileData.bio =
                    user.bio ||
                    profileData.bio;

                profileData.department =
                    user.department ??
                    profileData.department;

                profileData.studentId =
                    user.studentId ??
                    profileData.studentId;

                profileData.accountType =
                    user.accountType ||
                    profileData.accountType;

                profileData.avatar =
                    user.profileImage ||
                    profileData.avatar;

                profileData.cover =
                    user.coverImage ||
                    profileData.cover;

            }


            /* SAVE */

            saveProfile();

            updateLoginSession();

            updateProfileUI();


            /* CLOSE MODAL */

            const modal =
                document.querySelector(
                    ".profile-edit-modal"
                );

            if (modal) {
                modal.remove();
            }


            /* SUCCESS */

            showProfileToast(
                "Profile updated successfully ✓",
                "success"
            );


        } catch (error) {

            console.error(
                "Profile update error:",
                error
            );

            showProfileToast(
                error.message ||
                "Unable to update profile.",
                "error"
            );

        } finally {

            if (saveButton) {

                saveButton.disabled = false;

                saveButton.innerHTML = `
                    <i class="fa-solid fa-check"></i>
                    <span>Save Changes</span>
                `;

            }

        }

    }


    /* =====================================================
       17. IMAGE READER
    ===================================================== */

    function readImageAsDataURL(file) {

        return new Promise(
            (resolve, reject) => {

                const reader =
                    new FileReader();

                reader.onload =
                    () => resolve(
                        reader.result
                    );

                reader.onerror =
                    () => reject(
                        new Error(
                            "Unable to read image."
                        )
                    );

                reader.readAsDataURL(file);

            }
        );

    }


    /* =====================================================
       18. PROFILE PICTURE
    ===================================================== */

    if (avatarEditBtn) {

        avatarEditBtn.addEventListener(
            "click",
            changeProfilePicture
        );

    }


    async function changeProfilePicture() {

        const input =
            document.createElement("input");

        input.type = "file";

        input.accept =
            "image/png,image/jpeg,image/webp";


        input.addEventListener(
            "change",
            async event => {

                const file =
                    event.target.files[0];

                if (!file) {
                    return;
                }


                if (!file.type.startsWith("image/")) {

                    showProfileToast(
                        "Please select a valid image.",
                        "error"
                    );

                    return;

                }


                if (file.size > 5 * 1024 * 1024) {

                    showProfileToast(
                        "Image must be smaller than 5MB.",
                        "error"
                    );

                    return;

                }


                try {

                    const imageData =
                        await readImageAsDataURL(
                            file
                        );


                    profileData.avatar =
                        imageData;


                    saveProfile();

                    updateLoginSession();

                    updateProfileUI();


                    showProfileToast(
                        "Profile picture updated ✓",
                        "success"
                    );


                } catch (error) {

                    console.error(error);

                    showProfileToast(
                        "Unable to read the image.",
                        "error"
                    );

                }

            }
        );


        input.click();

    }


    /* =====================================================
       19. COVER PICTURE
    ===================================================== */

    if (coverEditBtn) {

        coverEditBtn.addEventListener(
            "click",
            changeCoverPicture
        );

    }


    async function changeCoverPicture() {

        const input =
            document.createElement("input");

        input.type = "file";

        input.accept =
            "image/png,image/jpeg,image/webp";


        input.addEventListener(
            "change",
            async event => {

                const file =
                    event.target.files[0];

                if (!file) {
                    return;
                }


                if (!file.type.startsWith("image/")) {

                    showProfileToast(
                        "Please select a valid image.",
                        "error"
                    );

                    return;

                }


                if (file.size > 8 * 1024 * 1024) {

                    showProfileToast(
                        "Cover image must be smaller than 8MB.",
                        "error"
                    );

                    return;

                }


                try {

                    const imageData =
                        await readImageAsDataURL(
                            file
                        );


                    profileData.cover =
                        imageData;


                    saveProfile();

                    updateLoginSession();

                    updateProfileUI();


                    showProfileToast(
                        "Cover picture updated ✓",
                        "success"
                    );


                } catch (error) {

                    console.error(error);

                    showProfileToast(
                        "Unable to read the cover image.",
                        "error"
                    );

                }

            }
        );


        input.click();

    }


    /* =====================================================
       20. SAVED EVENTS
    ===================================================== */

    function getSavedEvents() {

        try {

            return JSON.parse(
                localStorage.getItem(
                    "campusConnectSavedEvents"
                )
            ) || [];

        } catch (error) {

            return [];

        }

    }


    /* =====================================================
       21. REGISTERED EVENTS
    ===================================================== */

    function getRegisteredEvents() {

        try {

            return JSON.parse(
                localStorage.getItem(
                    "campusConnectRegisteredEvents"
                )
            ) || [];

        } catch (error) {

            return [];

        }

    }


    /* =====================================================
       22. STATISTICS
    ===================================================== */

    function updateStatistics() {

        const savedEvents =
            getSavedEvents();

        const registeredEvents =
            getRegisteredEvents();


        const statCards =
            document.querySelectorAll(
                ".profile-stat-card"
            );


        if (statCards.length >= 2) {

            const registeredNumber =
                statCards[0].querySelector(
                    "strong"
                );

            if (registeredNumber) {

                registeredNumber.textContent =
                    String(
                        registeredEvents.length
                    ).padStart(2, "0");

            }


            const savedNumber =
                statCards[1].querySelector(
                    "strong"
                );

            if (savedNumber) {

                savedNumber.textContent =
                    String(
                        savedEvents.length
                    ).padStart(2, "0");

            }

        }

    }


    /* =====================================================
       23. PROFILE NAVIGATION
    ===================================================== */

    profileNavLinks.forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const targetId =
                    link.getAttribute("href");


                if (
                    !targetId ||
                    !targetId.startsWith("#")
                ) {
                    return;
                }


                event.preventDefault();


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) {
                    return;
                }


                profileNavLinks.forEach(nav => {

                    nav.classList.remove(
                        "active"
                    );

                });


                link.classList.add(
                    "active"
                );


                target.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }
        );

    });


    /* =====================================================
       24. ACTIVE NAVIGATION
    ===================================================== */

    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(

                entries => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) {
                            return;
                        }


                        const sectionId =
                            entry.target.id;


                        profileNavLinks.forEach(
                            link => {

                                link.classList.remove(
                                    "active"
                                );


                                if (
                                    link.getAttribute(
                                        "href"
                                    ) ===
                                    `#${sectionId}`
                                ) {

                                    link.classList.add(
                                        "active"
                                    );

                                }

                            }
                        );

                    });

                },

                {
                    rootMargin:
                        "-20% 0px -65% 0px",

                    threshold: 0

                }

            );


        profileSections.forEach(section => {

            observer.observe(section);

        });

    }


    /* =====================================================
       25. LOGOUT
    ===================================================== */

    const logoutBtn =
        document.querySelector(
            ".profile-logout"
        );


    if (logoutBtn) {

        logoutBtn.addEventListener(
            "click",
            event => {

                event.preventDefault();


                const confirmLogout =
                    confirm(
                        "Are you sure you want to logout?"
                    );


                if (!confirmLogout) {
                    return;
                }


                localStorage.removeItem(
                    "campusConnectUser"
                );

                localStorage.removeItem(
                    "campusConnectCurrentUser"
                );

                localStorage.removeItem(
                    "campusConnectLoggedIn"
                );

                localStorage.removeItem(
                    "campusConnectLoginTime"
                );

                localStorage.removeItem(
                    "campusConnectRememberMe"
                );

                localStorage.removeItem(
                    "loggedInUser"
                );

                localStorage.removeItem(
                    "currentUser"
                );

                localStorage.removeItem(
                    "isLoggedIn"
                );

                localStorage.removeItem(
                    "campusConnectProfile"
                );


                window.location.href =
                    "login.html";

            }
        );

    }


    /* =====================================================
       26. TOAST
    ===================================================== */

    function showProfileToast(
        message,
        type = "success"
    ) {

        const oldToast =
            document.querySelector(
                ".profile-toast"
            );


        if (oldToast) {
            oldToast.remove();
        }


        const toast =
            document.createElement(
                "div"
            );


        toast.className =
            `profile-toast ${type}`;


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


        document.body.appendChild(toast);


        setTimeout(() => {

            toast.classList.add("show");

        }, 50);


        setTimeout(() => {

            toast.classList.remove("show");

            setTimeout(() => {

                toast.remove();

            }, 300);

        }, 3500);

    }


    /* =====================================================
       27. MOBILE MENU
    ===================================================== */

    const mobileMenuBtn =
        document.getElementById(
            "mobileMenuBtn"
        );

    const mainNav =
        document.querySelector(
            ".main-nav"
        );


    if (
        mobileMenuBtn &&
        mainNav
    ) {

        mobileMenuBtn.addEventListener(
            "click",
            () => {

                mainNav.classList.toggle(
                    "active"
                );

            }
        );

    }


    /* =====================================================
       28. INITIAL LOAD
    ===================================================== */

    updateProfileUI();

    updateStatistics();

    loadProfileFromMySQL();


    /* =====================================================
       29. CONSOLE
    ===================================================== */

    console.log(
        "===================================="
    );

    console.log(
        "CampusConnect Profile System"
    );

    console.log(
        "✓ Profile JS loaded"
    );

    console.log(
        "✓ Profile API:",
        PROFILE_API
    );

    console.log(
        "✓ Update API:",
        UPDATE_PROFILE_API
    );

    console.log(
        "✓ User ID:",
        getUserId()
    );

    console.log(
        "✓ Department support enabled"
    );

    console.log(
        "✓ Student ID support enabled"
    );

    console.log(
        "===================================="
    );

});
