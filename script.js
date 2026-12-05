
// =====================================
// SECRET PIXEL GARDEN
// Version 0.3
// =====================================


// =====================================
// NAVIGATION
// =====================================

const dropdown = document.querySelector(".dropdown");

const dropdownLinks = document.querySelectorAll(
    ".dropdown-menu a"
);

if (dropdown) {

    // Close menu after selecting a section.

    dropdownLinks.forEach((link) => {

        link.addEventListener("click", () => {
            dropdown.open = false;
        });

    });

    // Close menu when clicking outside.

    document.addEventListener("click", (event) => {

        if (!dropdown.contains(event.target)) {
            dropdown.open = false;
        }

    });

    // Close menu using Escape.

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && dropdown.open) {

            dropdown.open = false;

            dropdown.querySelector("summary").focus();

        }

    });

}


// =====================================
// ABOUT ME
// =====================================

const chibiImage = document.querySelector(
    "#chibi-image"
);

const characterPlaceholder = document.querySelector(
    "#character-placeholder"
);

const characterButton = document.querySelector(
    "#character-button"
);

const characterReaction = document.querySelector(
    "#character-reaction"
);

const dialogueText = document.querySelector(
    "#dialogue-text"
);

const dialogueNext = document.querySelector(
    "#dialogue-next"
);

const aboutSection = document.querySelector(
    "#about"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// =====================================
// CHARACTER IMAGE
// =====================================

function showCharacter() {

    chibiImage.hidden = false;
    characterPlaceholder.hidden = true;

}

function showPlaceholder() {

    chibiImage.hidden = true;
    characterPlaceholder.hidden = false;

}

if (chibiImage && characterPlaceholder) {

    chibiImage.addEventListener(
        "load",
        showCharacter
    );

    chibiImage.addEventListener(
        "error",
        showPlaceholder
    );

    if (chibiImage.complete) {

        if (chibiImage.naturalWidth > 0) {

            showCharacter();

        } else {

            showPlaceholder();

        }

    }

}


// =====================================
// CHARACTER INTERACTION
// =====================================

const characterMessages = [

    "Hello! ♡",
    "Hehe!",
    "Nice to see you!",
    "You found me!",
    "Have a lovely day!",
    "Keep growing ♡"

];

let reactionIndex = 0;
let reactionTimer;
let bounceTimer;

if (characterButton && characterReaction) {

    characterButton.addEventListener("click", () => {

        characterReaction.textContent =
            characterMessages[reactionIndex];

        reactionIndex =
            (reactionIndex + 1) % characterMessages.length;

        characterReaction.classList.add("visible");

        clearTimeout(reactionTimer);

        reactionTimer = setTimeout(() => {

            characterReaction.classList.remove("visible");

        }, 2500);

        if (!reducedMotion.matches) {

            characterButton.classList.remove("is-happy");

            void characterButton.offsetWidth;

            characterButton.classList.add("is-happy");

            clearTimeout(bounceTimer);

            bounceTimer = setTimeout(() => {

                characterButton.classList.remove("is-happy");

            }, 500);

        }

    });

}


// =====================================
// TYPEWRITER EFFECT
// =====================================

if (dialogueText && dialogueNext && aboutSection) {

    const originalParagraphs = Array.from(
        dialogueText.querySelectorAll("p")
    );

    const messages = originalParagraphs.map(

        paragraph => paragraph.textContent
            .trim()
            .replace(/\s+/g, " ")

    );

    let paragraphIndex = 0;
    let characterIndex = 0;
    let typingTimer;

    let typingStarted = false;
    let typingFinished = false;

    // Separate visual layer for animation.

    const visualLayer = document.createElement("div");

    visualLayer.className = "typing-visual";

    visualLayer.setAttribute(
        "aria-hidden",
        "true"
    );

    const visualParagraphs = messages.map(() => {

        const paragraph = document.createElement("p");

        visualLayer.appendChild(paragraph);

        return paragraph;

    });


    // Finish typing and display original text.

    function finishTyping() {

        typingFinished = true;

        clearTimeout(typingTimer);

        dialogueText.classList.remove("is-typing");

        visualLayer.remove();

        dialogueNext.hidden = true;

    }


    // Display one character at a time.

    function typeCharacter() {

        if (typingFinished) return;

        if (paragraphIndex >= messages.length) {

            finishTyping();

            return;

        }

        const currentMessage = messages[paragraphIndex];

        characterIndex += 1;

        visualParagraphs[paragraphIndex].textContent =
            currentMessage.slice(0, characterIndex);

        if (characterIndex >= currentMessage.length) {

            paragraphIndex += 1;

            characterIndex = 0;

            typingTimer = setTimeout(
                typeCharacter,
                150
            );

        } else {

            typingTimer = setTimeout(
                typeCharacter,
                18
            );

        }

    }


    // Start the animation once.

    function startTyping() {

        if (typingStarted || typingFinished) return;

        typingStarted = true;

        if (reducedMotion.matches) {

            finishTyping();

            return;

        }

        dialogueText.classList.add("is-typing");

        dialogueText.appendChild(visualLayer);

        dialogueNext.hidden = false;

        typeCharacter();

    }


    // Skip animation using the dialogue arrow.

    dialogueNext.addEventListener(
        "click",
        finishTyping
    );


    // Start typing when dialogue enters the viewport.

    if (
        "IntersectionObserver" in window &&
        !reducedMotion.matches
    ) {

        const aboutObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        startTyping();

                        observer.disconnect();

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        aboutObserver.observe(dialogueText);

    }


    // Respect accessibility preferences.

    reducedMotion.addEventListener("change", event => {

        if (event.matches) {

            finishTyping();

        }

    });

}


// =====================================
// WEBSITE READY
// =====================================

console.log("Secret Pixel Garden — v0.3 ♡");
