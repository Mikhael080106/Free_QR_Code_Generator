let qrCodeInstance = null;

document.addEventListener('DOMContentLoaded', function() {
    const urlInput = document.getElementById('urlInput');
    const generateBtn = document.getElementById('generateBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const qrResult = document.getElementById('qrResult');
    const qrcodeDiv = document.getElementById('qrcode');
    const generatedUrlSpan = document.getElementById('generatedUrl');

    generateBtn.addEventListener('click', generateQRCode);
    
    urlInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            generateQRCode();
        }
    });

    downloadBtn.addEventListener('click', downloadQRCode);

    function generateQRCode() {
        const url = urlInput.value.trim();

        if (!url) {
            alert('Please enter a URL');
            return;
        }

        if (!isValidURL(url)) {
            alert('Please enter a valid URL (e.g., https://example.com)');
            return;
        }

        qrcodeDiv.innerHTML = '';

        if (qrCodeInstance) {
            qrCodeInstance = null;
        }

        qrCodeInstance = new QRCode(qrcodeDiv, {
            text: url,
            width: 256,
            height: 256,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });

        generatedUrlSpan.textContent = url;
        qrResult.classList.remove('hidden');

        qrResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function isValidURL(string) {
        try {
            const url = new URL(string);
            return url.protocol === "http:" || url.protocol === "https:";
        } catch (_) {
            return false;
        }
    }

    function downloadQRCode() {
        const canvas = qrcodeDiv.querySelector('canvas');
        
        if (!canvas) {
            alert('No QR code to download. Please generate one first.');
            return;
        }

        canvas.toBlob(function(blob) {
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            const timestamp = new Date().getTime();
            
            link.href = url;
            link.download = `qrcode_${timestamp}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        });
    }
});
