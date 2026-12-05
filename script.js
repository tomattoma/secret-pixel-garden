
// Secret Pixel Garden
// Version 0.2

const dropdown = document.querySelector(".dropdown");

const dropdownLinks = document.querySelectorAll(
    ".dropdown-menu a"
);

// Close the menu after selecting a section.

dropdownLinks.forEach((link) => {
    link.addEventListener("click", () => {
        dropdown.open = false;
    });
});

// Close the menu when clicking outside.

document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) {
        dropdown.open = false;
    }
});

// Keyboard accessibility.

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && dropdown.open) {
        dropdown.open = false;
        dropdown.querySelector("summary").focus();
    }
});

console.log("Secret Pixel Garden — v0.2 ♡");
