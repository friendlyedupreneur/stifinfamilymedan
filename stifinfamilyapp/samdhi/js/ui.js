function updateUI() {
    let level = Math.floor(xp / 50) + 1;
    let sisaXP = xp % 50;
    let persen = (sisaXP / 50) * 100;

    const levelEl = document.getElementById("level-text");
    const expEl = document.getElementById("exp-text");
    const barEl = document.getElementById("exp-bar");

    if(levelEl) levelEl.innerText = "Level " + level;
    if(expEl) expEl.innerText = Math.floor(persen) + "% EXP";
    if(barEl) barEl.style.width = persen + "%";
}
window.updateUI = updateUI;

function toggleFocus() {
    document.body.classList.toggle("focus-mode");
    const btn = document.getElementById("focus-btn");
    if (!btn) return;

    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => console.log("Fullscreen ditolak:", err));
        btn.innerText = "❌";
    } else {
        document.exitFullscreen().catch(err => console.log("Exit fullscreen gagal:", err));
        btn.innerText = "🎮";
    }
}
window.toggleFocus = toggleFocus;

function toggleMenu() {
    const menu = document.getElementById("menu");
    if (menu) menu.classList.toggle("active");
}
window.toggleMenu = toggleMenu;

document.addEventListener("click", (e) => {
    const menu = document.getElementById("menu");
    const menuBtn = document.getElementById("menu-btn");
    if (!menu || !menu.classList.contains("active")) return;
    if (menu.contains(e.target) || menuBtn.contains(e.target)) return;
    menu.classList.remove("active");
});

function checkOrientation() {
    const warn = document.getElementById("portrait-warn");
    if (!warn) return;
    warn.style.display = (window.innerHeight > window.innerWidth) ? "flex" : "none";
}
window.checkOrientation = checkOrientation;
window.addEventListener("resize", checkOrientation);