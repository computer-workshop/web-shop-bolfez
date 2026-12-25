
document.addEventListener("DOMContentLoaded", function () {

    const toggleMenu = document.getElementById("toggle-menu");
    const navMain = document.getElementById("nav-main");
    const closeMenu = document.getElementById("close-menu");
    const overlay = document.getElementById("menu-overlay");

    if (!toggleMenu || !navMain || !closeMenu || !overlay) {
        console.log("عناصر منو پیدا نشدند!");
        return;
    }

    toggleMenu.addEventListener("click", function () {
        navMain.classList.toggle("active");
        overlay.classList.toggle("active");
    });

    closeMenu.addEventListener("click", function () {
        navMain.classList.remove("active");
        overlay.classList.remove("active");
    });

    overlay.addEventListener("click", function () {
        navMain.classList.remove("active");
        overlay.classList.remove("active");
    });

});
