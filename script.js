let html5QrCode;

function switchTab(type) {
    const cardSec = document.getElementById('card-section');
    const qrSec = document.getElementById('qr-section');
    const tabCard = document.getElementById('tab-card');
    const tabQr = document.getElementById('tab-qr');

    if (type === 'qr') {
        cardSec.classList.add('hidden');
        qrSec.classList.remove('hidden');
        tabQr.classList.add('active-tab');
        tabCard.classList.remove('active-tab');
        startScanner();
    } else {
        qrSec.classList.add('hidden');
        cardSec.classList.remove('hidden');
        tabCard.classList.add('active-tab');
        tabQr.classList.remove('active-tab');
        if(html5QrCode) html5QrCode.stop();
    }
}

function startScanner() {
    html5QrCode = new Html5Qrcode("reader");
    const config = { fps: 10, qrbox: { width: 250, height: 250 } };

    html5QrCode.start({ facingMode: "environment" }, config, (decodedText) => {
        // If scanner detects ANY QR code, we trigger success
        html5QrCode.stop();
        triggerSuccess();
    });
}

function processPayment() {
    const name = document.getElementById('card-name').value;
    if(!name) return alert("Enter Name");
    triggerSuccess();
}

function triggerSuccess() {
    document.getElementById('card-section').classList.add('hidden');
    document.getElementById('qr-section').classList.add('hidden');
    document.getElementById('loader-container').classList.remove('hidden');

    setTimeout(() => {
        document.getElementById('loader-container').classList.add('hidden');
        document.getElementById('success-screen').classList.remove('hidden');
    }, 3000);
}