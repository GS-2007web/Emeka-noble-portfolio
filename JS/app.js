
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