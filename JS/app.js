
// Select all filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// Select all project cards
const projectCards = document.querySelectorAll(".project-card");

// Add a click event to each filter button
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate the clicked button
        button.classList.add("active");

        // Get the selected category
        const category = button.dataset.filter;

        // Check each project card
        projectCards.forEach(card => {

            const projectCategory = card.dataset.category;

            if (
                category === "all" ||
                category === projectCategory
            ) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});



const toggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".navbar");

function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.textContent = open ? "✕" : "☰";
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

toggle.addEventListener("click", () => {
    setMenu(!nav.classList.contains("open"));
});

nav.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
});


const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitBtn = document.getElementById("submit-btn");
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const formData = new FormData(contactForm);

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            alert("Message sent successfully! Thank you for contacting me.");
            contactForm.reset();
        } else {
            alert("Message could not be sent. Please try again.");
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    }

    submitBtn.textContent = "Send Message →";
    submitBtn.disabled = false;
});
