/* =========================================================
   CAMPUSCONNECT - CONTACT PAGE
   FRONTEND ONLY
   Form Validation + Success/Error Popups
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    // =====================================================
    // EMAIL VALIDATION
    // =====================================================
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // =====================================================
    // HTML SECURITY (ESCAPE HTML)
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
    // CLOSE ANY POPUP
    // =====================================================
    function closePopup(popupId) {
        const popup = document.getElementById(popupId);
        if (popup) {
            popup.remove();
        }
    }

    // =====================================================
    // SHOW ERROR POPUP
    // =====================================================
    function showErrorPopup(errorMessage) {
        closePopup("contactErrorPopup");
        closePopup("contactSuccessPopup");

        const popup = document.createElement("div");
        popup.id = "contactErrorPopup";

        popup.innerHTML = `
            <div class="contact-popup-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 9999;">
                <div class="contact-error-popup" style="background: #fff; padding: 30px; border-radius: 10px; text-align: center; max-width: 400px; width: 90%; box-shadow: 0 5px 15px rgba(0,0,0,0.3);">
                    
                    <button type="button" class="contact-popup-close" onclick="document.getElementById('contactErrorPopup').remove()" style="float: right; border: none; background: none; font-size: 20px; cursor: pointer;">&times;</button>
                    
                    <div class="contact-error-icon" style="color: #dc3545; font-size: 50px; margin-bottom: 15px;">
                        <i class="fa-solid fa-circle-exclamation"></i>
                    </div>
                    
                    <h2 style="margin: 0 0 10px; color: #333;">Oops! Error</h2>
                    
                    <p style="color: #666; margin-bottom: 20px;">
                        ${escapeHTML(errorMessage)}
                    </p>
                    
                    <button type="button" class="btn btn-danger" onclick="document.getElementById('contactErrorPopup').remove()" style="background: #dc3545; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">
                        Try Again
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(popup);
    }

    // =====================================================
    // SHOW SUCCESS POPUP
    // =====================================================
    function showSuccessPopup(name) {
        closePopup("contactSuccessPopup");
        closePopup("contactErrorPopup");

        const popup = document.createElement("div");
        popup.id = "contactSuccessPopup";

        popup.innerHTML = `
            <div class="contact-popup-overlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 9999;">
                <div class="contact-success-popup" style="background: #fff; padding: 30px; border-radius: 10px; text-align: center; max-width: 400px; width: 90%; box-shadow: 0 5px 15px rgba(0,0,0,0.3);">
                    
                    <button type="button" class="contact-popup-close" onclick="document.getElementById('contactSuccessPopup').remove()" style="float: right; border: none; background: none; font-size: 20px; cursor: pointer;">&times;</button>
                    
                    <div class="contact-success-icon" style="color: #28a745; font-size: 50px; margin-bottom: 15px;">
                        <i class="fa-solid fa-circle-check"></i>
                    </div>
                    
                    <h2 style="margin: 0 0 10px; color: #333;">Message Sent <span>Successfully!</span></h2>
                    
                    <p style="color: #666; margin-bottom: 20px;">
                        Thank you${name ? `, ${escapeHTML(name)}` : ""}. We'll get back to you as soon as possible.
                    </p>
                    
                    <button type="button" class="btn btn-primary" onclick="document.getElementById('contactSuccessPopup').remove()" style="background: #007bff; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">
                        Done <i class="fa-solid fa-check"></i>
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(popup);
    }

    // =====================================================
    // FORM SUBMIT EVENT
    // =====================================================
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Get values
        const name = document.getElementById("name")?.value.trim() || "";
        const email = document.getElementById("email")?.value.trim() || "";
        const subject = document.getElementById("subject")?.value || "";
        const message = document.getElementById("message")?.value.trim() || "";

        // Validation Checks
        if (!name || !email || !subject || !message) {
            showErrorPopup("All fields are required.");
            return;
        }

        if (!isValidEmail(email)) {
            showErrorPopup("Invalid email address.");
            return;
        }

        // Submit Button Loading State
        const submitButton = contactForm.querySelector(".contact-submit");

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.innerHTML = `
                <span>Sending...</span>
                <i class="fa-solid fa-spinner fa-spin"></i>
            `;
        }

        // Frontend Submission Delay
        setTimeout(() => {
            showSuccessPopup(name);
            contactForm.reset();

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.innerHTML = `
                    <span>Send Message</span>
                    <i class="fa-solid fa-paper-plane"></i>
                `;
            }
        }, 700);
    });

    console.log("CampusConnect contact.js loaded successfully.");
});
