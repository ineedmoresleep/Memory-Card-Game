
// Variables
const cards = document.querySelectorAll(".card"),
      timeTag = document.querySelector(".time b"),
      flipsTag = document.querySelector(".flips b"),
      refreshBtn = document.querySelector(".details button");

let maxTime = 20;
let timeLeft = maxTime;
let flips = 0;
let matchedCard = 0;
let disableDeck = false;
let isPlaying = false;
let cardOne, cardTwo, timer;


// Function to Initialize the Timer
function initTimer() {
    if (timeLeft <= 0) {
        clearInterval(timer);
        return;
    }

    timeLeft--;
    timeTag.innerText = timeLeft;

    if (timeLeft === 0) {
        clearInterval(timer);
    }
}


// Function to Handle the Card Flipping
function flipCard({currentTarget: clickedCard}) {

    if (!isPlaying) {
        isPlaying = true;
        timer = setInterval(initTimer, 1000);
    }

    if (
        clickedCard !== cardOne &&
        !disableDeck &&
        timeLeft > 0 &&
        !clickedCard.classList.contains("flip")
    ) {

        flips++;
        flipsTag.innerText = flips;

        clickedCard.classList.add("flip");

        if (!cardOne) {
            return cardOne = clickedCard;
        }

        cardTwo = clickedCard;
        disableDeck = true;

        let cardOneImg = cardOne.querySelector(".back-view img").src,
            cardTwoImg = cardTwo.querySelector(".back-view img").src;

        matchCard(cardOneImg, cardTwoImg);
    }
}


// Function to Check if Two Flipped Cards Match
function matchCard(img1, img2) {

    if (img1 === img2) {

        matchedCard++;

        if (matchedCard === 6 && timeLeft > 0) {
            clearInterval(timer);
        }

        cardOne.removeEventListener("click", flipCard);
        cardTwo.removeEventListener("click", flipCard);

        cardOne = cardTwo = null;

        return disableDeck = false;
    }

    setTimeout(() => {
        cardOne.classList.add("shake");
        cardTwo.classList.add("shake");
    }, 400);

    setTimeout(() => {
        cardOne.classList.remove("shake", "flip");
        cardTwo.classList.remove("shake", "flip");

        cardOne = cardTwo = null;
        disableDeck = false;

    }, 1200);
}


// Function to Start Playing the Game
function shuffleCard() {

    timeLeft = maxTime;
    flips = matchedCard = 0;

    cardOne = cardTwo = null;

    clearInterval(timer);

    timeTag.innerText = timeLeft;
    flipsTag.innerText = flips;

    disableDeck = isPlaying = false;

    let arr = [1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6];

    // Shuffle the cards
    arr.sort(() => Math.random() > 0.5 ? 1 : -1);

    cards.forEach((card, index) => {

        card.classList.remove("flip", "shake");

        let imgTag = card.querySelector(".back-view img");

        imgTag.src = `img-${arr[index]}.png`;

        // Prevent duplicate event listeners
        card.removeEventListener("click", flipCard);
        card.addEventListener("click", flipCard);

    });
}


// Refresh Button
refreshBtn.addEventListener("click", shuffleCard);


// Start the Game
shuffleCard();
