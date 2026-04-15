
document.addEventListener('DOMContentLoaded', (event) => {
    function updateCountdown() {
        // April = 3 (0-based index)
        const weddingDate = new Date(2026, 3, 26, 15, 30, 0).getTime();

        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance <= 0) {
            clearInterval(countdownInterval);
            document.getElementById('countdown').innerHTML = '💍 The wedding has started!';
            return;
        }

        const months = Math.floor(distance / (1000 * 60 * 60 * 24 * 30));
        const days = Math.floor((distance % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

        document.getElementById('months').innerText = months;
        document.getElementById('days').innerText = days;
        document.getElementById('hours').innerText = hours;
        document.getElementById('minutes').innerText = minutes;
    }

    function detectOS() {
        const userAgent = window.navigator.userAgent || window.navigator.vendor || window.opera;

        // Check for Apple devices
        if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
            // Apple devices
            document.getElementById('appleLink').style.display = 'inline';
        } else {
            // Other devices
            document.getElementById('googleLink').style.display = 'inline';
        }
    }

    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown();

    detectOS(); // Call the function to display the correct link
});
