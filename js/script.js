const hamburger = document.querySelector(".hamburger");
const globalNav = document.querySelector(".global-nav");
const menuText = document.querySelector(".menu-text");

const toggleMenu = () => {
    const isOpen = globalNav.classList.toggle("is-open");

    hamburger.classList.toggle("is-open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
    hamburger.setAttribute(
        "aria-label",
        isOpen ? "メニューを閉じる" : "メニューを開く"
    );

    menuText.textContent = isOpen ? "CLOSE" : "MENU";
};

hamburger.addEventListener("click", toggleMenu);

globalNav.addEventListener("click", (e) => {
    if (e.target.closest("a") && globalNav.classList.contains("is-open")) {
        toggleMenu();
    }
});

document.addEventListener("click", (e) => {
    if (
        globalNav.classList.contains("is-open") &&
        !globalNav.contains(e.target) &&
        !hamburger.contains(e.target)
    ) {
        toggleMenu();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && globalNav.classList.contains("is-open")) {
        toggleMenu();
        hamburger.focus();
    }
});
/* スクロール時のヘッダー */

const header = document.querySelector(".header");
const hero = document.querySelector(".hero");

const updateHeader = () => {
    const heroBottom = hero.getBoundingClientRect().bottom;

    header.classList.toggle(
        "is-scrolled",
        heroBottom <= 70
    );
};

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", updateHeader);
window.addEventListener("load", updateHeader);

updateHeader();
/* 追従する説明会申込みボタン */

const floatingBriefing = document.querySelector(".floating-briefing");
const floatingClose = document.querySelector(".floating-briefing-close");

let isBriefingClosed = false;

const updateFloatingBriefing = () => {
    const heroBottom = hero.getBoundingClientRect().bottom;
    const footerTop = document.querySelector(".footer").getBoundingClientRect().top;

    floatingBriefing.classList.toggle(
        "is-visible",
        heroBottom <= 70 &&
        footerTop >= window.innerHeight &&
        !isBriefingClosed
    );
};

window.addEventListener("scroll", updateFloatingBriefing, { passive: true });
window.addEventListener("resize", updateFloatingBriefing);

floatingClose.addEventListener("click", () => {
    isBriefingClosed = true;
    floatingBriefing.classList.remove("is-visible");
});

updateFloatingBriefing();
const reasonSlider = document.querySelector(".reason-slider");

let isDragging = false;
let startX = 0;
let startScroll = 0;

reasonSlider.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    isDragging = true;
    startX = e.clientX;
    startScroll = reasonSlider.scrollLeft;

    reasonSlider.classList.add("is-dragging");
    reasonSlider.setPointerCapture(e.pointerId);
});

reasonSlider.addEventListener("pointermove", (e) => {
    if (!isDragging) return;

    reasonSlider.scrollLeft = startScroll - (e.clientX - startX);
});

function stopDragging() {
    isDragging = false;
    reasonSlider.classList.remove("is-dragging");
}

reasonSlider.addEventListener("pointerup", stopDragging);
reasonSlider.addEventListener("pointercancel", stopDragging);
reasonSlider.addEventListener("lostpointercapture", stopDragging);

reasonSlider.addEventListener("dragstart", (e) => {
    e.preventDefault();
});