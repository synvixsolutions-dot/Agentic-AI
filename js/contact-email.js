
const EMAILJS_PUBLIC_KEY = "dVanzBLFKKBO15NhP";
const EMAILJS_SERVICE_ID = "service_3aapumj";
const EMAILJS_TEMPLATE_ID = "template_0fs0ued";

emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
});

// Use one handler for the homepage and contact.html.
document.addEventListener("submit", async (event) => {
    const form = event.target;

    if (!form.matches("#contactForm")) return;

    event.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    const originalText = button.textContent;

    const data = new FormData(form);

    const topicLabels = {
        join: "Join the club",
        collaborate: "Collaborate",
        speak: "Speak at an event",
        general: "Something else"
    };

    const templateParams = {
        name: data.get("name"),
        email: data.get("email"),
        topic: topicLabels[data.get("topic")] || data.get("topic"),
        message: data.get("message")
    };

    button.disabled = true;
    button.textContent = "Sending...";

    try {
        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams
        );

        alert("Your message has been sent successfully!");

        form.reset();

    } catch (error) {
        console.error("EmailJS error:", error);

        alert(
            "Sorry, your message could not be sent. Please try again."
        );

    } finally {
        button.disabled = false;
        button.textContent = originalText;
    }
});
