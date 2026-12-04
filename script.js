const enterButton = document.getElementById("enterButton");
const welcomeMessage = document.getElementById("welcomeMessage");
const continueButton = document.getElementById("continueButton");

const welcomeScreen = document.querySelector(".welcome-screen");
const birthdayScreen = document.getElementById("birthdayScreen");

const memoryButton = document.getElementById("memoryButton");
const herPage = document.getElementById("herPage");

const ourPageButton = document.getElementById("ourPageButton");
const ourPage = document.getElementById("ourPage");

const letterButton = document.getElementById("letterButton");
const letterScreen = document.getElementById("letterScreen");

const openLetterButton = document.getElementById("openLetterButton");
const letterReveal = document.getElementById("letterReveal");

const finalButton = document.getElementById("finalButton");
const finalScreen = document.getElementById("finalScreen");


// WELCOME SCREEN
enterButton.addEventListener("click", function() {
    welcomeMessage.style.display = "block";
    enterButton.textContent = "Aww, hello baby! ❤️";
    enterButton.disabled = true;
});


// BIRTHDAY SCREEN
continueButton.addEventListener("click", function() {
    welcomeScreen.style.display = "none";
    birthdayScreen.style.display = "flex";
    window.scrollTo(0, 0);
});


// HER PHOTO GALLERY
memoryButton.addEventListener("click", function() {
    birthdayScreen.style.display = "none";
    herPage.style.display = "block";
    window.scrollTo(0, 0);
});


// OUR PHOTO GALLERY
ourPageButton.addEventListener("click", function() {
    herPage.style.display = "none";
    ourPage.style.display = "block";
    window.scrollTo(0, 0);
});


// LETTER SCREEN
letterButton.addEventListener("click", function() {
    ourPage.style.display = "none";
    letterScreen.style.display = "flex";
    window.scrollTo(0, 0);
});


// OPEN THE LETTER
openLetterButton.addEventListener("click", function() {
    letterReveal.style.display = "block";

    // Trigger the unfolding animation
    letterReveal.classList.remove("unfold");
    void letterReveal.offsetWidth;
    letterReveal.classList.add("unfold");

    openLetterButton.style.display = "none";
});


// FINAL SCREEN
finalButton.addEventListener("click", function() {
    letterScreen.style.display = "none";
    finalScreen.style.display = "flex";
    window.scrollTo(0, 0);
});
// BACKGROUND MUSIC
const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async function() {
    if (backgroundMusic.paused) {
        try {
            await backgroundMusic.play();
            musicButton.textContent = "♫";
            musicButton.classList.add("playing");
            musicButton.setAttribute("aria-label", "Pause music");
        } catch (error) {
            console.error("Audio playback failed:", error);
        }
    } else {
        backgroundMusic.pause();
        musicButton.textContent = "♪";
        musicButton.classList.remove("playing");
        musicButton.setAttribute("aria-label", "Play music");
    }
});
