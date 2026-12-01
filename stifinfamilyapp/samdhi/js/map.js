function tampilkanLoading(namaPulau, url) {
    const overlay = document.getElementById('warp-overlay');
    const msg = document.getElementById('warp-msg');
    const map = document.querySelector('.map-wrapper');

    if (map) {
        map.style.transition = "transform 0.8s ease";
        map.style.transform = "scale(1.8)";
    }

    if (msg) msg.innerText = `MEMASUKI ${namaPulau.toUpperCase()}...`;
    
    setTimeout(() => { if(overlay) overlay.classList.add('active'); }, 400);
    setTimeout(() => { window.location.href = url; }, 1400);
}
window.tampilkanLoading = tampilkanLoading;

// === FUNGSI GEMBOK PULAU ===
function cekPulau(namaPulau, syaratPulau) {
    let saveData = localStorage.getItem(`${syaratPulau}VillageSave`);
    let isCleared = false;
    
    if (saveData) {
        let parsed = JSON.parse(saveData);
        if (parsed.gameCompleted || parsed.maindraCleared) isCleared = true;
    }

    if (isCleared) {
        // Kalau udah tamat Maindra, buka Narakta
        if(namaPulau === 'Narakta') {
            tampilkanLoading(namaPulau, 'narakta/index.html');
        } else {
            alert(`Pulau ${namaPulau} sedang dalam tahap pengembangan (Under Construction).`);
        }
    } else {
        alert(`🔒 Pulau ${namaPulau} masih terkunci!\n\nSelesaikan petualangan di Pulau Maindra terlebih dahulu untuk membuka akses.`);
    }
}
window.cekPulau = cekPulau;

function terimaSOS() { alert("Menerima Sinyal SOS!\n\nMenghubungkan ke server Ardhaqal... Bersiap untuk Co-op Battle!"); }
window.terimaSOS = terimaSOS;

const isMobile = /Android|iPhone/i.test(navigator.userAgent);
if (isMobile) { document.body.classList.add("mobile-mode"); }

function giveXP(amount) { if (window.Samdhi && window.Samdhi.postMessage) window.Samdhi.postMessage("xp:" + amount); }
function giveGold(amount) { if (window.Samdhi && window.Samdhi.postMessage) window.Samdhi.postMessage("gold:" + amount); }
window.giveXP = giveXP;
window.giveGold = giveGold;