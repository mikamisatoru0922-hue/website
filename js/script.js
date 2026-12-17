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
    if (e.target.closest("a")) {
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