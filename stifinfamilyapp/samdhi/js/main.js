document.addEventListener("DOMContentLoaded", () => {
    // 1. Set Nama Player
    const nameEl = document.getElementById("player-name");
    if (nameEl && window.userData) nameEl.innerText = userData.name;
    
    // 2. Load UI Dasar
    if (window.updateUI) updateUI();
    if (window.checkOrientation) checkOrientation();
    if (window.scrollChatToBottom) scrollChatToBottom();
    
    // 3. Load Preview Inventory
    if (window.updatePreviewInventory) updatePreviewInventory();

    // 4. Cek Badge Player (Kalau udah tamat Ma'indra)
    let maindraSave = JSON.parse(localStorage.getItem('maindraVillageSave'));
    if(maindraSave && maindraSave.gameCompleted) {
        const badgeEl = document.getElementById("player-badge");
        if(maindraSave.finalEnding === 'stay') {
            badgeEl.innerHTML = '🌊 Perwakilan Ma\'indra';
            badgeEl.style.color = '#38bdf8';
            badgeEl.style.borderColor = '#38bdf8';
            badgeEl.style.background = 'rgba(56, 189, 248, 0.2)';
        } else {
            badgeEl.innerHTML = '🌪️ Pengembara Bebas';
        }
    }

    console.log("🟢 DASHBOARD READY — User:", window.userData);
});