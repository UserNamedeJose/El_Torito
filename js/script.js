document.addEventListener("DOMContentLoaded", () => {
    const hmbBtn = document.querySelector(".hmb-button");
    const nav = document.querySelector("header nav");

    if (hmbBtn && nav) {
        hmbBtn.addEventListener("click", () => {
            nav.classList.toggle("hidden");
            const isExpanded = !nav.classList.contains("hidden");
            hmbBtn.setAttribute("aria-expanded", String(isExpanded));
        });
    }
});