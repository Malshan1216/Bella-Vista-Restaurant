// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("show");
    menuToggle.textContent = navbar.classList.contains("show") ? "✕" : "☰";
});

// Close mobile menu after clicking a link
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
        menuToggle.textContent = "☰";
    });
});

// Menu category filters
const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        foodCards.forEach(card => {
            if (
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});

// Reservation form demo
const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");
const bookingDate = document.getElementById("bookingDate");

// Prevent selecting a past date
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

reservationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!reservationForm.reportValidity()) return;

    const selectedDate = bookingDate.value;

    if (selectedDate < localToday) {
        formMessage.textContent = "Please select a valid future date.";
        return;
    }

    formMessage.textContent =
        "Thank you! Your reservation request has been received (demo only).";

    reservationForm.reset();
    bookingDate.min = localToday;
});

// Automatic copyright year
document.getElementById("year").textContent = new Date().getFullYear();