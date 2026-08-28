/* =========================================================
   CAMPUSCONNECT - ORGANIZATION DETAILS JS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const joinButton = document.getElementById("joinOrganizationBtn");
    const organizationName = document.getElementById("organizationName");

    if (joinButton && organizationName) {
        joinButton.addEventListener("click", () => {
            const name = organizationName.textContent.trim();
            const confirmed = window.confirm(
                `To join ${name}, please create or sign in to your CampusConnect account. Would you like to continue to registration?`
            );

            if (confirmed) {
                window.location.href = "register.html";
            }
        });
    }

    const yearElements = document.querySelectorAll("[data-current-year]");
    yearElements.forEach((element) => {
        element.textContent = new Date().getFullYear();
    });

    console.log("CampusConnect Organization Details JS Loaded Successfully.");
});
