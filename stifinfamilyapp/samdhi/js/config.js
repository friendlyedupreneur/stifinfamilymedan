const userData = {
    uid: "offline-tester-001",
    name: "Komandan (Offline)",
    level: 1,
    gold: 0
};

let xp = 75;

window.userData = userData;
window.getXP = () => xp;
window.setXP = (v) => { xp = v; if (window.updateUI) window.updateUI(); };