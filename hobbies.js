
// =====================================
// SECRET PIXEL GARDEN
// Version 0.5
// =====================================


// =====================================
// NAVIGATION
// =====================================

const dropdown = document.querySelector(".dropdown");

const dropdownLinks = document.querySelectorAll(
    ".dropdown-menu a"
);

if (dropdown) {

    dropdownLinks.forEach((link) => {

        link.addEventListener("click", () => {
            dropdown.open = false;
        });

    });

    document.addEventListener("click", (event) => {

        if (!dropdown.contains(event.target)) {
            dropdown.open = false;
        }

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && dropdown.open) {

            dropdown.open = false;

            dropdown.querySelector("summary").focus();

        }

    });

}



const hobbiesNavbar = document.querySelector(".navbar");
if (hobbiesNavbar) {
 const updateHeight = () => document.documentElement.style.setProperty("--navbar-height", `${hobbiesNavbar.offsetHeight}px`);
 updateHeight();
 if ("ResizeObserver" in window) new ResizeObserver(updateHeight).observe(hobbiesNavbar);
 else window.addEventListener("resize", updateHeight);
}
