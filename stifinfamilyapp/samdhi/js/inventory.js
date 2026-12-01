// Database Item Lengkap
const dbItems = {
    weapons: [{ id: 'trisulaKarang', nama: 'Trisula Karang', icon: '🔱' }, { id: 'pusakaArus', nama: 'Pusaka Arus', icon: '🌀' }],
    lifepath: [{ id: 'eliksirBening', nama: 'Eliksir Bening', icon: '🧪' }],
    common: [
        { id: 'karangBiru', nama: 'Karang Biru', icon: '🪸' }, { id: 'mutiaraRetak', nama: 'Mutiara Retak', icon: '🐚' },
        { id: 'pasirPalung', nama: 'Pasir Palung', icon: '⏳' }, { id: 'tetesanEmbun', nama: 'Tetesan Embun', icon: '💧' },
        { id: 'daunKelp', nama: 'Daun Kelp', icon: '🌿' }, { id: 'getahZamrud', nama: 'Getah Zamrud', icon: '🍯' },
        { id: 'batuArus', nama: 'Batu Arus', icon: '🪨' }, { id: 'pasirBesi', nama: 'Pasir Besi', icon: '🪨' }
    ],
    rare: [
        { id: 'getahDamai', nama: 'Getah Damai', icon: '🍯' }, { id: 'refleksBening', nama: 'Refleks Bening', icon: '👁️' },
        { id: 'taliArus', nama: 'Tali Arus', icon: '〰️' }, { id: 'skalaHarmoni', nama: 'Skala Harmoni', icon: '⚖️' }
    ],
    core: [{ id: 'jantungMaindra', nama: 'Jantung Ma\'indra', icon: '🫀' }]
};

function renderInventoryGrid(category, elementId, cssClass) {
    const container = document.getElementById(elementId);
    if (!container) return;
    container.innerHTML = '';
    
    // Ambil data global
    let globalInventory = JSON.parse(localStorage.getItem('playerInventory')) || {};
    let villageSave = JSON.parse(localStorage.getItem('maindraVillageSave')) || {};
    let combinedInventory = { ...globalInventory, ...villageSave };

    dbItems[category].forEach(item => {
        const qty = combinedInventory[item.id] || 0;
        if(qty > 0) { // Hanya render kalau punya itemnya
            const card = document.createElement('div');
            card.className = `inv-item-card ${cssClass}`;
            card.innerHTML = `
                <div class="item-icon">${item.icon}</div>
                <div class="item-qty">${qty}</div>
                <div class="item-name">${item.nama}</div>
            `;
            container.appendChild(card);
        }
    });
}

function updatePreviewInventory() {
    let globalInventory = JSON.parse(localStorage.getItem('playerInventory')) || {};
    let villageSave = JSON.parse(localStorage.getItem('maindraVillageSave')) || {};
    let combined = { ...globalInventory, ...villageSave };
    
    let previewContainer = document.getElementById('main-inventory-preview');
    if(!previewContainer) return;
    
    previewContainer.innerHTML = '';
    let count = 0;
    
    // Urutan prioritas item yg ditampilin di depan
    const allItems = [...dbItems.weapons, ...dbItems.lifepath, ...dbItems.rare, ...dbItems.common, ...dbItems.core];
    
    for (let item of allItems) {
        if (count >= 6) break; // Max 6 slot
        let qty = combined[item.id] || 0;
        if(qty > 0) {
            previewContainer.innerHTML += `
                <div class="inv-slot" title="${item.nama}">
                    <div class="inv-icon">${item.icon}</div>
                    <div class="inv-amt">${qty}</div>
                    <div style="font-size:11px; color:#94a3b8; margin-top:4px;">${item.nama}</div>
                </div>
            `;
            count++;
        }
    }
    
    if(count === 0) {
        previewContainer.innerHTML = `<div style="grid-column: span 2; text-align: center; color: #64748b; font-size: 12px; padding: 20px;">Ransel Kosong. Mulai jelajahi Ma'indra!</div>`;
    }
}
window.updatePreviewInventory = updatePreviewInventory;

function bukaFullInventory() {
    const modal = document.getElementById('modal-inventory-full');
    modal.classList.add('active');
    renderInventoryGrid('weapons', 'grid-weapons', 'gear');
    renderInventoryGrid('lifepath', 'grid-lifepath', '');
    renderInventoryGrid('common', 'grid-common', '');
    renderInventoryGrid('rare', 'grid-rare', 'rare');
    renderInventoryGrid('core', 'grid-core', 'core');
}
window.bukaFullInventory = bukaFullInventory;

function tutupFullInventory() {
    document.getElementById('modal-inventory-full').classList.remove('active');
}
window.tutupFullInventory = tutupFullInventory;