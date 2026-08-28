
/* =========================================================
   CAMPUSCONNECT
   EVENT DETAILS JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("CampusConnect Event Details JS loaded successfully.");


    /* =====================================================
       SHARE EVENT
    ===================================================== */

    const shareButton = document.getElementById("shareEventBtn");

    if (shareButton) {

        shareButton.addEventListener("click", async () => {

            const eventTitle =
                document.querySelector(".event-details-heading h1")?.textContent.trim()
                || "CampusConnect Event";

            const eventUrl = window.location.href;

            /* Modern Share API */

            if (navigator.share) {

                try {

                    await navigator.share({
                        title: eventTitle,
                        text: `Check out ${eventTitle} on CampusConnect.`,
                        url: eventUrl
                    });

                    console.log("Event shared successfully.");

                } catch (error) {

                    console.log("Share cancelled.");

                }

            }

            /* Fallback: Copy URL */

            else {

                try {

                    await navigator.clipboard.writeText(eventUrl);

                    showShareMessage("Event link copied!");

                } catch (error) {

                    showShareMessage("Unable to copy event link.");

                }

            }

        });

    }


    /* =====================================================
       SHARE MESSAGE
    ===================================================== */

    function showShareMessage(message) {

        const oldMessage =
            document.querySelector(".share-success-message");

        if (oldMessage) {
            oldMessage.remove();
        }

        const messageBox = document.createElement("div");

        messageBox.className = "share-success-message";

        messageBox.textContent = message;

        messageBox.style.position = "fixed";
        messageBox.style.bottom = "30px";
        messageBox.style.right = "30px";
        messageBox.style.zIndex = "9999";
        messageBox.style.padding = "14px 20px";
        messageBox.style.borderRadius = "10px";
        messageBox.style.background = "#111827";
        messageBox.style.color = "#ffffff";
        messageBox.style.fontSize = "14px";
        messageBox.style.fontWeight = "600";
        messageBox.style.boxShadow = "0 10px 30px rgba(0,0,0,0.20)";

        document.body.appendChild(messageBox);

        setTimeout(() => {

            messageBox.style.opacity = "0";
            messageBox.style.transition = "opacity 0.3s ease";

            setTimeout(() => {
                messageBox.remove();
            }, 300);

        }, 2500);

    }


    /* =====================================================
       RELATED EVENT CARDS
    ===================================================== */

    const relatedCards =
        document.querySelectorAll(".related-event-card");

    relatedCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.classList.add("is-hovered");

        });

        card.addEventListener("mouseleave", () => {

            card.classList.remove("is-hovered");

        });

    });


    /* =====================================================
       RELATED EVENT LINKS
    ===================================================== */

    const relatedLinks =
        document.querySelectorAll(".related-event-card a");

    relatedLinks.forEach(link => {

        link.addEventListener("click", () => {

            console.log("Opening related event...");

        });

    });

});


