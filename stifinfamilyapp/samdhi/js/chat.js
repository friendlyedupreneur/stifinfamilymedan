function scrollChatToBottom() {
    const chatBox = document.getElementById('global-chat-box');
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
}
window.scrollChatToBottom = scrollChatToBottom;

function kirimGlobalChat() {
    const input = document.getElementById('global-chat-input');
    const pesan = input.value.trim();
    if (pesan !== "") {
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        const chatBox = document.getElementById('global-chat-box');
        const msgEl = document.createElement('div');
        msgEl.className = 'chat-msg me';
        msgEl.innerHTML = `<span class="time">${timeStr}</span><span class="sender" onclick="openPlayerInfo('Anda')">[Anda]</span> <span class="text">${pesan}</span>`;
        chatBox.appendChild(msgEl);
        input.value = "";
        scrollChatToBottom();
    }
}
window.kirimGlobalChat = kirimGlobalChat;

function handleGlobalChatEnter(event) {
    if (event.key === "Enter") kirimGlobalChat();
}
window.handleGlobalChatEnter = handleGlobalChatEnter;

function openPlayerInfo(playerName) {
    if (playerName === 'Anda') return;
    alert(`Membuka profil pemain: ${playerName}\nFitur ini akan membuka pop-up status pemain untuk Party/Trade.`);
}
window.openPlayerInfo = openPlayerInfo;
