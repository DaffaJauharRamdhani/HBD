
/* =========================================
   ELEMENTS
========================================= */

const pages = document.querySelectorAll(".page");

const musicPage = document.getElementById("musicPage");
const envelopePage = document.getElementById("envelopePage");
const letterPage = document.getElementById("letterPage");
const giftPage = document.getElementById("giftPage");

const audioPlayer = document.getElementById("audioPlayer");
const musicControl = document.getElementById("musicControl");

const backgroundHearts = document.getElementById("backgroundHearts");


/* =========================================
   MUSIC LIST
========================================= */

const songs = [
    {
        title: "Song Number One",
        file: "Kita Usahakan Rumah itu.mp3"
    },
    {
        title: "Song Number Two",
        file: "The Cure.mp3"
    },
    {
        title: "Song Number Three",
        file: "Berpayung Tuhan.mp3"
    },
  
];

let selectedSong = 0;
let currentPreview = null;


/* =========================================
   PAGE NAVIGATION
========================================= */

function changePage(targetPage) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    targetPage.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    createConfetti();
}


/* =========================================
   MUSIC SELECTION
========================================= */

const musicCards = document.querySelectorAll(".music-card");
const previewButtons = document.querySelectorAll(".preview-button");

musicCards.forEach(card => {

    card.addEventListener("click", () => {

        selectedSong = Number(card.dataset.song);

        musicCards.forEach(item => {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

    });

});


/* =========================================
   MUSIC PREVIEW
========================================= */

previewButtons.forEach(button => {

    button.addEventListener("click", async (event) => {

        event.stopPropagation();

        const index = Number(button.dataset.preview);

        if (currentPreview === index && !audioPlayer.paused) {

            audioPlayer.pause();
            currentPreview = null;

            button.textContent = "▶";
            button.classList.remove("playing");

            return;
        }

        audioPlayer.pause();

        previewButtons.forEach(item => {
            item.textContent = "▶";
            item.classList.remove("playing");
        });

        audioPlayer.src = songs[index].file;
        currentPreview = index;

        try {

            await audioPlayer.play();

            button.textContent = "Ⅱ";
            button.classList.add("playing");

        } catch (error) {

            currentPreview = null;

            alert("Musik tidak ditemukan. Periksa file lagu di folder assets/music.");

        }

    });

});


/* =========================================
   CONTINUE TO ENVELOPE
========================================= */

const continueButton = document.getElementById("continueButton");

continueButton.addEventListener("click", async () => {

    selectedSong = Number(selectedSong);

    audioPlayer.pause();
    audioPlayer.src = songs[selectedSong].file;

    try {

        await audioPlayer.play();

    } catch (error) {

        console.log("Musik belum dapat diputar:", error);

    }

    musicControl.classList.add("show");

    changePage(envelopePage);

    startFloatingHearts();

});


/* =========================================
   MUSIC CONTROL
========================================= */

musicControl.addEventListener("click", async () => {

    if (audioPlayer.paused) {

        try {

            await audioPlayer.play();

            musicControl.textContent = "♫";

        } catch (error) {

            alert("Musik tidak dapat diputar.");

        }

    } else {

        audioPlayer.pause();

        musicControl.textContent = "♪";

    }

});

audioPlayer.addEventListener("pause", () => {
    musicControl.textContent = "♪";
});

audioPlayer.addEventListener("play", () => {
    musicControl.textContent = "♫";
});


/* =========================================
   ENVELOPE ANIMATION
========================================= */

const envelopeWrapper = document.getElementById("envelopeWrapper");

const openEnvelopeButton = document.getElementById("openEnvelopeButton");

let envelopeOpened = false;

function openEnvelope() {

    if (envelopeOpened) return;

    envelopeOpened = true;

    envelopeWrapper.classList.add("open");

    openEnvelopeButton.disabled = true;

    openEnvelopeButton.textContent = "Opening Your Letter...";

    setTimeout(() => {

        changePage(letterPage);

        startTyping();

        openEnvelopeButton.disabled = false;

    }, 1600);

}

envelopeWrapper.addEventListener("click", openEnvelope);

openEnvelopeButton.addEventListener("click", openEnvelope);


/* =========================================
   LETTER TYPING ANIMATION
========================================= */

const typingText = document.getElementById("typingText");

const letterMessage = `Happy birthday, my special person!

20 tahunn buaa, welcomee di kepala duaa...
bua hebat, bua bisa ngelewatin semua tantangan dan bua bisa bertahann sampe titik ini
aku bangga sama bua, aku cinta sama bua terus jadi nadhifa yang aku kenal ya bua..
i love u moree bua panjang umur buaa, kamu harus percaya di depan sana banyak hal hal baik yang nunggu bua
lupain semua kesalahan" bua, jadiin pelajaran jadiin motivasi buat kehidupan bua di depan sana
aku sayang sama bua, bua jangan bt wae ke akuu, cedii di bt an wae buaa
bua sayang kan sama aku bua? pastinya dong masaa engga, maaf bua belakangan ini aku suka bikin bt bua aku sayang sama bua aku kecian liat bua nangic kaya tadiiiii ga tega aku liat na bua
jadi pribadi yang lebii baik ya bua, harus terus sayang sama umii, sama nanau, sama keluargss buaaa, sama aku, sama temen temen bua dan yang lebii petingg sayang sama diri bua sendirii
jangan nyerah sama masalah yang datang sama bua, itu cobaan buat buaa, biar bua bisa lebih kuat lagii nantinya, jangan nyerah bua JANGAN SAMPE MALAH NYAKITIN DIRI BUA!!!
apapun yang terjadi bua harus tetap jadi diri sendiri, jadi Nadhifa Zahra yang selalu senyumm yang selalu bauu
semoga mimpi mimpi bua tercapai satu persatu, jangan lupa berdoa selalu bua
bua harus tetep inget sama alloh bua biar bua selalu di jaga, jangan lupa sholat, baca al qur an dannnnn hal hal positif lainnyaaa
pokonya bua harus cemangat harus teguh pendirian no no ke babawa sama hal hal aneh, selama kamu berusaha untuk jadi yang terbaik, aku selalu percaya samabua
jangan tinggalin aku ya cantik, aku mau teyus nemenin hari hari bua..
Once again, happy birthday, Nadhifa Zahra Syaifi!

I hope this little surprise makes your day even more beautiful. ♡`;

let typingStarted = false;

function startTyping() {

    if (typingStarted) return;

    typingStarted = true;

    let index = 0;

    function typeCharacter() {

        if (index < letterMessage.length) {

            typingText.textContent += letterMessage.charAt(index);

            index++;

            let delay = letterMessage.charAt(index - 1) === "\n"
                ? 180
                : 32;

            setTimeout(typeCharacter, delay);

        }

    }

    typeCharacter();

}


/* =========================================
   GALLERY ANIMATION
========================================= */

const photoCards = document.querySelectorAll(".photo-card");

const photoObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform =
                entry.target.classList.contains("visible-left")
                    ? "rotate(-2deg) translateY(0)"
                    : "rotate(2deg) translateY(0)";

            photoObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

photoCards.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";

    if (index % 2 === 0) {
        card.classList.add("visible-left");
    }

    photoObserver.observe(card);

});


/* =========================================
   TO GIFT PAGE
========================================= */

const toGiftButton = document.getElementById("toGiftButton");

toGiftButton.addEventListener("click", () => {

    changePage(giftPage);

});


/* =========================================
   OPEN GIFT
========================================= */

const giftWrapper = document.getElementById("giftWrapper");

const openGiftButton = document.getElementById("openGiftButton");

const finalMessage = document.getElementById("finalMessage");

let giftOpened = false;

function openGift() {

    if (giftOpened) return;

    giftOpened = true;

    giftWrapper.classList.add("open");

    openGiftButton.disabled = true;

    openGiftButton.textContent = "Your Surprise Is Here...";

    setTimeout(() => {

        finalMessage.classList.add("show");

        openGiftButton.style.display = "none";

        createConfetti();

        finalMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 1000);

}

giftWrapper.addEventListener("click", openGift);

openGiftButton.addEventListener("click", openGift);


/* =========================================
   FLOATING HEARTS
========================================= */

let heartsStarted = false;

function startFloatingHearts() {

    if (heartsStarted) return;

    heartsStarted = true;

    const symbols = ["♡", "♥", "💕", "💗", "✿"];

    setInterval(() => {

        const heart = document.createElement("span");

        heart.classList.add("heart-particle");

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (14 + Math.random() * 18) + "px";

        const duration = 5 + Math.random() * 5;

        heart.style.animationDuration = duration + "s";

        backgroundHearts.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);

    }, 900);

}


/* =========================================
   CONFETTI
========================================= */

function createConfetti() {

    const colors = [
        "#ed9bb8",
        "#f8c9d9",
        "#ffffff",
        "#d77b9b",
        "#e9b1c5"
    ];

    for (let i = 0; i < 65; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";
        piece.style.top = "-15px";
        piece.style.left = Math.random() * 100 + "vw";

        piece.style.width = "8px";
        piece.style.height = "10px";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.zIndex = "100";
        piece.style.pointerEvents = "none";
        piece.style.borderRadius = "2px";

        const duration = 2 + Math.random() * 2;

        piece.animate([
            {
                transform: "translateY(0) rotate(0)",
                opacity: 1
            },
            {
                transform:
                    `translateY(110vh) rotate(${Math.random() * 720}deg)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            easing: "ease-in",
            fill: "forwards"
        });

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, duration * 1000);

    }

}


/* =========================================
   INITIALIZATION
========================================= */

console.log("Birthday Surprise for Nadhifa is ready! ♡");
