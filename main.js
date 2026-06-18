let currentAudio = null;
let currentCard = null;

function playMusic(element) {
    const audioSrc = element.getAttribute('data-audio');
    const fillBar = element.querySelector('.progress-fill');
    const timeDisplay = element.querySelector('.time-display');

    // JIKA KARTU YANG SAMA DIKLIK (Toggle Play/Pause)
    if (currentCard === element) {
        if (!currentAudio.paused) {
            currentAudio.pause();
            element.classList.remove('active');
        } else {
            currentAudio.play();
            element.classList.add('active');
        }
        return;
    }

    // JIKA KARTU BERBEDA DIKLIK: Reset lagu sebelumnya
    if (currentAudio) {
        currentAudio.pause();
        // Kembalikan visual kartu lama ke posisi nol
        if (currentCard) {
            currentCard.classList.remove('active');
            currentCard.querySelector('.progress-fill').style.width = '0%';
            currentCard.querySelector('.time-display').innerText = '0:00 / 0:00';
        }
    }

    // Putar Audio Baru
    currentAudio = new Audio(audioSrc);
    element.classList.add('active');
    currentCard = element;

    currentAudio.play().catch(error => {
        console.log("File audio tidak ditemukan atau diblokir browser.", error);
    });

    // SISTEM PELACAK DURASI (Menit & Detik)
    currentAudio.addEventListener('timeupdate', () => {
        if (!currentAudio) return;

        const currentTime = currentAudio.currentTime;
        const duration = currentAudio.duration || 0;

        // Hitung persentase progress bar
        const progressPercent = (currentTime / duration) * 100;
        fillBar.style.width = `${progressPercent}%`;

        // Format ke dalam teks menit:detik
        timeDisplay.innerText = `${formatTime(currentTime)} / ${formatTime(duration)}`;
    });

    // Otomatis reset saat musik selesai
    currentAudio.onended = function() {
        element.classList.remove('active');
        fillBar.style.width = '0%';
        timeDisplay.innerText = '0:00 / 0:00';
        currentCard = null;
        currentAudio = null;
    };
}

// Fungsi pembantu mengubah detik mentah menjadi format menit:detik (contoh 03:24)
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}
