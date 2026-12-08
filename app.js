// Get Monthly and Yearly buttons
const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");

// Get all prices and billing labels
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

// Function to change billing period
function setPeriod(period) {

    // Change prices
    prices.forEach(function(price) {
        price.textContent = "₹" + price.dataset[period];
    });

    // Change billing labels
    units.forEach(function(unit) {
        unit.textContent = period === "monthly"
            ? "per month"
            : "per year";
    });

    // Update active button
    monthlyBtn.classList.toggle("active", period === "monthly");
    yearlyBtn.classList.toggle("active", period === "yearly");

    // Accessibility update
    monthlyBtn.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyBtn.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );
}

// Button click events
monthlyBtn.addEventListener("click", function() {
    setPeriod("monthly");
});

yearlyBtn.addEventListener("click", function() {
    setPeriod("yearly");
});

// Default billing period
setPeriod("monthly");