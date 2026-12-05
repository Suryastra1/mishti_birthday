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

// NAUGHTYFY WRAPPED
const wrappedScreen = document.getElementById("wrappedScreen");
const wrappedStartButton = document.getElementById("wrappedStartButton");

const wrappedStats = document.getElementById("wrappedStats");
const minutesCounter = document.getElementById("minutesCounter");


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


// NAUGHTYFY WRAPPED SCREEN
const wrappedMusic = document.getElementById("wrappedMusic");

finalButton.addEventListener("click", function() {

    letterScreen.style.display = "none";
    wrappedScreen.style.display = "flex";

    // Switch songs
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;

    activeMusic = wrappedMusic;
wrappedMusic.currentTime = 0;
wrappedMusic.volume = 0.7;
wrappedMusic.play().catch(error => {
    console.log("Wrapped music playback failed:", error);
});

    window.scrollTo(0, 0);

});

// START NAUGHTYFY WRAPPED
// START NAUGHTYFY WRAPPED
wrappedStartButton.addEventListener("click", function() {

    // Hide the opening content
    document.querySelector(".naughtyfy-logo").style.display = "none";
    document.querySelector(".naughtyfy-tagline").style.display = "none";
    document.querySelector(".wrapped-divider").style.display = "none";
    document.querySelector(".wrapped-eyebrow").style.display = "none";
    document.querySelector(".wrapped-content h1").style.display = "none";
    document.querySelector(".wrapped-intro").style.display = "none";
    wrappedStartButton.style.display = "none";

    // Reveal statistics
    wrappedStats.style.display = "block";

    // Animate the counter
    const target = 233280;
    const duration = 2500;
    const startTime = performance.now();

    function updateCounter(currentTime) {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const currentNumber = Math.floor(progress * target);

        minutesCounter.textContent = currentNumber.toLocaleString("en-US");

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }

    requestAnimationFrame(updateCounter);

        // Move to the nickname quiz
    document.getElementById("nextWrappedButton").addEventListener("click", function() {
        wrappedStats.style.display = "none";
        document.getElementById("nameQuiz").style.display = "block";
        window.scrollTo(0, 0);
    });

});// NICKNAME QUIZ

const nameOptions = document.querySelectorAll(".name-option");
const quizFeedback = document.getElementById("quizFeedback");
const revealNamesButton = document.getElementById("revealNamesButton");

nameOptions.forEach(function(option) {

    option.addEventListener("click", function() {

        // Prevent another selection
        nameOptions.forEach(function(button) {
            button.disabled = true;
        });

        if (option.dataset.answer === "correct") {
            quizFeedback.textContent = "CORRECT! ❤️";
        } else {
            quizFeedback.textContent = "NOT QUITE! 😌";
        }

        // Reveal the next button
        revealNamesButton.style.display = "inline-block";

    });

});

// REVEAL TOP 5 NICKNAMES

const topNamesReveal = document.getElementById("topNamesReveal");
const nextNicknameButton = document.getElementById("nextNicknameButton");

const nicknames = [
    { rank: "#5 MOST USED", name: "SONA" },
    { rank: "#4 MOST USED", name: "MISHTI" },
    { rank: "#3 MOST USED", name: "BABY" },
    { rank: "#2 MOST USED", name: "MUMMUM" },
    { rank: "#1 MOST USED", name: "ANU" }
];

let nicknameIndex = 0;


// Move from quiz to nickname reveal

revealNamesButton.addEventListener("click", function() {

    document.getElementById("nameQuiz").style.display = "none";
    topNamesReveal.style.display = "block";

    // Reset the sequence
    nicknameIndex = 0;
    nextNicknameButton.textContent = "Reveal next →";
    nextNicknameButton.style.display = "inline-block";

    window.scrollTo(0, 0);

});


// Reveal each nickname and then the leaderboard

nextNicknameButton.addEventListener("click", function() {

    if (nicknameIndex < nicknames.length - 1) {

        nicknameIndex++;

        document.getElementById("nicknameRank").textContent =
            nicknames[nicknameIndex].rank;

        document.getElementById("nicknameName").textContent =
            nicknames[nicknameIndex].name;

        // Replay entrance animation
        const card = document.getElementById("nicknameCard");

        card.classList.remove("nickname-pop");
        void card.offsetWidth;
        card.classList.add("nickname-pop");

        // Special treatment for Anu
        if (nicknameIndex === nicknames.length - 1) {
            nextNicknameButton.textContent = "See your final ranking →";
        }

    } else {

        // Reveal the complete leaderboard
        topNamesReveal.style.display = "none";

        document.getElementById("finalLeaderboard").style.display = "block";

        window.scrollTo(0, 0);

    }

});
// MOVE TO HER NAUGHTYFY WRAPPED

const continueHerWrappedButton =
    document.getElementById("continueHerWrappedButton");

const herWrappedIntro =
    document.getElementById("herWrappedIntro");

continueHerWrappedButton.addEventListener("click", function() {

    document.getElementById("finalLeaderboard").style.display = "none";

    herWrappedIntro.style.display = "block";

    window.scrollTo(0, 0);

});
// START HER NICKNAME REVEAL

const startHerWrappedButton =
    document.getElementById("startHerWrappedButton");

const herNicknameReveal =
    document.getElementById("herNicknameReveal");

startHerWrappedButton.addEventListener("click", function() {

    herWrappedIntro.style.display = "none";

    herNicknameReveal.style.display = "block";

    window.scrollTo(0, 0);

});
// HER TOP 5 NICKNAMES

const herNicknames = [
    { rank: "#5 MOST USED", name: "DUSTU" },
    { rank: "#4 MOST USED", name: "LOKKHI CHELE" },
    { rank: "#3 MOST USED", name: "SURJO" },
    { rank: "#2 MOST USED", name: "KIRON" },
    { rank: "#1 MOST USED", name: "BEBU" }
];

let herNicknameIndex = 0;

const nextHerNicknameButton =
    document.getElementById("nextHerNicknameButton");

nextHerNicknameButton.addEventListener("click", function() {

    if (herNicknameIndex < herNicknames.length - 1) {

        herNicknameIndex++;

        document.getElementById("herNicknameRank").textContent =
            herNicknames[herNicknameIndex].rank;

        document.getElementById("herNicknameName").textContent =
            herNicknames[herNicknameIndex].name;

        const card = document.getElementById("herNicknameCard");

        card.classList.remove("nickname-pop");
        void card.offsetWidth;
        card.classList.add("nickname-pop");

        if (herNicknameIndex === herNicknames.length - 1) {
            nextHerNicknameButton.textContent =
                "See the final ranking →";
        }

    } else {

        herNicknameReveal.style.display = "none";

        document.getElementById("herFinalLeaderboard").style.display =
            "block";

        window.scrollTo(0, 0);

    }

});
// MOVE TO INSIDE JOKES

const continueInsideJokesButton =
    document.getElementById("continueInsideJokesButton");

const insideJokesIntro =
    document.getElementById("insideJokesIntro");

continueInsideJokesButton.addEventListener("click", function() {

    document.getElementById("herFinalLeaderboard").style.display = "none";

    insideJokesIntro.style.display = "block";

    window.scrollTo(0, 0);

});
// START INSIDE JOKES

const startInsideJokesButton =
    document.getElementById("startInsideJokesButton");

const insideJokeReveal =
    document.getElementById("insideJokeReveal");

startInsideJokesButton.addEventListener("click", function() {

    insideJokesIntro.style.display = "none";

    insideJokeReveal.style.display = "block";

    window.scrollTo(0, 0);

});
// INSIDE JOKES SEQUENCE

const insideJokes = [
    { rank: "#3 — THE CLASSIC", text: "MAATHAAA KHARAAAP", color: "playful-pink" },
    { rank: "#2 — THE ICONIC ONE", text: "This Halloween...", color: "playful-purple" },
    { rank: "#1 — THE UNFORGETTABLE", text: "With force..if you don't,then I will", color: "playful-orange" }
];

let insideJokeIndex = 0;

const nextInsideJokeButton =
    document.getElementById("nextInsideJokeButton");

nextInsideJokeButton.addEventListener("click", function() {

    if (insideJokeIndex < insideJokes.length - 1) {

        insideJokeIndex++;

        document.getElementById("insideJokeRank").textContent =
            insideJokes[insideJokeIndex].rank;

        document.getElementById("insideJokeText").textContent =
            insideJokes[insideJokeIndex].text;

        const card = document.getElementById("insideJokeCard");

        card.className = "inside-joke-card " + insideJokes[insideJokeIndex].color;

        // Replay the entrance animation
        card.classList.remove("nickname-pop");
        void card.offsetWidth;
        card.classList.add("nickname-pop");

        if (insideJokeIndex === insideJokes.length - 1) {
            nextInsideJokeButton.textContent = "See them all together →";
        }

    } else {

    insideJokeReveal.style.display = "none";

    document.getElementById("allInsideJokes").style.display = "block";

    window.scrollTo(0, 0);

}
});
// BACKGROUND MUSIC

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

let activeMusic = backgroundMusic;

musicButton.addEventListener("click", async function() {

    if (activeMusic.paused) {

        try {
            await activeMusic.play();

            musicButton.textContent = "♫";
            musicButton.classList.add("playing");
            musicButton.setAttribute("aria-label", "Pause music");

        } catch (error) {
            console.error("Audio playback failed:", error);
        }

    } else {

        activeMusic.pause();

        musicButton.textContent = "♪";
        musicButton.classList.remove("playing");
        musicButton.setAttribute("aria-label", "Play music");

    }

});