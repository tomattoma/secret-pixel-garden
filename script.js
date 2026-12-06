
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

const characterPath = "assets/images/characters/";

const reactions = [
    ["wave", "Hiii! Nice to see you! ♡"],
    ["shy", "Aww, you're making me blush!"],
    ["heart", "Sending you a little love ♡"],
    ["wink", "Hehe, you found me!"],
    ["flowers", "A little flower for you! ✿"]
];

const sprites = new Map();

for (const pose of ["idle", ...reactions.map(r => r[0])]) {

    const image = new Image();

    image.src = characterPath + pose + ".png";

    sprites.set(pose, image);

}

function setPose(pose) {

    const image = sprites.get(pose);

    if (chibiImage && image?.complete && image.naturalWidth) {

        chibiImage.src = image.src;

    }

}

let reactionIndex = 0;
let reactionTimer;
let bounceTimer;
let lastSecret = false;


function scatterHearts() {

    if (reducedMotion.matches) return;

    const area = characterButton.closest(".character-area");

    if (!area) return;

    area.querySelectorAll(".pixel-heart").forEach(el => el.remove());

    for (let i = 0; i < 5; i++) {

        const heart = document.createElement("span");

        heart.className = "pixel-heart";

        heart.setAttribute("aria-hidden", "true");

        heart.textContent = i % 2 ? "♡" : "♥";

        heart.style.setProperty("--dx", `${(i - 2) * 30}px`);

        heart.style.animationDelay = `${i * 70}ms`;

        area.appendChild(heart);

        setTimeout(() => heart.remove(), 1500);

    }

}


if (characterButton && characterReaction) {

    characterButton.addEventListener("click", () => {

        const secret = !lastSecret && Math.random() < 0.05;

        lastSecret = secret;

        let pose, message;

        if (secret) {

            [pose, message] = [
                "wink",
                "Hehe, you really like clicking me, huh? ♡"
            ];

        } else {

            [pose, message] = reactions[reactionIndex];

            reactionIndex = (reactionIndex + 1) % reactions.length;

        }

        setPose(pose);

        characterReaction.textContent = gardenT(message);

        characterReaction.classList.add("visible");

        clearTimeout(reactionTimer);

        reactionTimer = setTimeout(() => {

            characterReaction.classList.remove("visible");

            setPose("idle");

        }, 3000);


        if (!reducedMotion.matches) {

            scatterHearts();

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


    function finishTyping() {

        typingFinished = true;

        clearTimeout(typingTimer);

        dialogueText.classList.remove("is-typing");

        visualLayer.remove();

        dialogueNext.hidden = true;

    }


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


    dialogueNext.addEventListener(
        "click",
        finishTyping
    );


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


    reducedMotion.addEventListener("change", event => {

        if (event.matches) {

            finishTyping();

        }

    });

}


// =====================================
// EDUCATION & LANGUAGES
// =====================================

const educationSection = document.querySelector("#education");


// Update language descriptions.

const kazakhDescription = document.querySelector(
    ".kazakh-card .language-info p"
);

const russianDescription = document.querySelector(
    ".russian-card .language-info p"
);

const russianLevel = document.querySelector(
    ".russian-card .language-level"
);

if (kazakhDescription) {

    kazakhDescription.textContent =
        gardenT("My native language and an important part of my cultural identity.");

}

if (russianDescription) {

    russianDescription.textContent =
        gardenT("Growing up bilingual in Kazakhstan, I have spoken Russian since childhood.");

}

if (russianLevel) {

    russianLevel.textContent = gardenT("Native-level fluency");

}


initializeEducationReveal();

// =====================================
// EDUCATION SCROLL REVEAL
// =====================================

function initializeEducationReveal() {

    if (
        !educationSection ||
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {

        return;

    }


    const journeyCard = educationSection.querySelector(
        ".education-journey-card"
    );

    const learningCards = Array.from(
        educationSection.querySelectorAll(".learning-card")
    );

    const languageCards = Array.from(
        document.querySelectorAll("#languages .language-card")
    );


    const revealElements = [];


    if (journeyCard) {

        journeyCard.classList.add("journey-reveal");

        revealElements.push(journeyCard);

    }


    learningCards.forEach((card, index) => {

        card.classList.add("card-reveal");

        card.style.setProperty(
            "--reveal-delay",
            `${index * 110}ms`
        );

        revealElements.push(card);

    });


    languageCards.forEach((card, index) => {

        card.classList.add("card-reveal");

        card.style.setProperty(
            "--reveal-delay",
            `${index * 120}ms`
        );

        revealElements.push(card);

    });


    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-revealed");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08,
            rootMargin: "0px 0px -15px 0px"
        }

    );


    revealElements.forEach(element => {

        revealObserver.observe(element);
        if (element.classList.contains("card-reveal")) {
            element.addEventListener("animationend", event => {
                if (event.target === element && event.animationName === "educationCardReveal") element.classList.remove("card-reveal");
            });
        }

        // Keep keyboard navigation accessible.

        element.addEventListener("focusin", () => {

            element.classList.add("is-revealed");
            if (element.classList.contains("card-reveal")) element.classList.remove("card-reveal");

            revealObserver.unobserve(element);

        });

    });


    // Disable animation if accessibility preferences change.

    reducedMotion.addEventListener("change", event => {

        if (event.matches) {

            revealElements.forEach(element => {

                element.classList.add("is-revealed");

            });

            revealObserver.disconnect();

        }

    });

}


// =====================================
// WEBSITE READY
// =====================================

// Sticky navigation height
const navbar = document.querySelector(".navbar");
if (navbar) {
    const updateNavbarHeight = () => document.documentElement.style.setProperty("--navbar-height", `${navbar.offsetHeight}px`);
    updateNavbarHeight();
    if ("ResizeObserver" in window) new ResizeObserver(updateNavbarHeight).observe(navbar);
    else window.addEventListener("resize", updateNavbarHeight);
}

// Inventory: hover previews and click-to-pin, with explicit dismissal.
const skillSlots = [...document.querySelectorAll("details.skill-slot")];
let pinnedSkill = null;
function showSkill(slot = null) {
    skillSlots.forEach(item => { item.open = item === slot; });
}
skillSlots.forEach(slot => {
    const summary = slot.querySelector("summary");
    summary.addEventListener("click", event => {
        event.preventDefault();
        pinnedSkill = pinnedSkill === slot ? null : slot;
        showSkill(pinnedSkill);
    });
    slot.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse") {
            if (pinnedSkill !== slot) pinnedSkill = null;
            showSkill(slot);
        }
    });
    slot.addEventListener("pointerleave", event => {
        if (event.pointerType === "mouse") showSkill(pinnedSkill);
    });
});
document.addEventListener("click", event => {
    if (!event.target.closest("details.skill-slot")) {
        pinnedSkill = null;
        showSkill();
    }
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        pinnedSkill = null;
        showSkill();
    }
});
console.log("Secret Pixel Garden — v0.6.1 ♡");
