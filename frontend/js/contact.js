
// ======================================
// SAHIL PORTFOLIO - CONTACT FORM
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("form-status");

    if (!contactForm || !formStatus) {
        return;
    }

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const formData = {
            name: contactForm.name.value.trim(),
            email: contactForm.email.value.trim(),
            subject: contactForm.subject.value.trim(),
            message: contactForm.message.value.trim()
        };

        formStatus.textContent = "Sending your message...";
        submitButton.disabled = true;

        try {

            const response = await fetch(
                "http://https://sahil-portfolio-backend-0eu5.onrender.com/api/contact",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(formData)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to send message.");
            }

            formStatus.textContent = result.message;

            contactForm.reset();

        } catch (error) {

            console.error("Contact Form Error:", error);

            formStatus.textContent =
                "Unable to send your message. Please try again.";

        } finally {

            submitButton.disabled = false;

        }

    });

});