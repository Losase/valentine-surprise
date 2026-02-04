function createHeart() {
    const heart = document.createElement("div"); // makes an element
    heart.classList.add("heart"); // gives it CSS styling
    heart.innerHTML = "💗" 

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = Math.random() * 20 + 10 + "px";

    document.body.appendChild(heart); // adds to page

    // removing heart after animation is over
    setTimeout(()=> {
        heart.remove();
    }, 5000);
}

// create hearts every 300ms
setInterval(createHeart, 300)

const noBtn = document.getElementById("no-btn");

let noClickCount = 0;

const noMessages = [
    "You choose this by mistake👀",
    "Are you sure sure? 🥺",
    "I request you reconsider your choice 😿",
    "Don't you love me? 🧐"
];

noBtn.addEventListener("click", () => {
    if (noClickCount < noMessages.length){
        noBtn.textContent = noMessages[noClickCount]
        noClickCount++
    }
    else{
        moveButtonRandomly();
    }
});

function moveButtonRandomly(){
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;

    noBtn.style.transform = `translate(${x}px, ${y}px)`
}

const yesBtn = document.getElementById("yes-btn");
const questionSection = document.querySelector(".question-section");
const giftSection = document.getElementById("gift-section");

yesBtn.addEventListener("click", () => {
    questionSection.innerHTML = "<h1>She has AGREED!!!</h1>";

    yesBtn.style.display = "none";
    noBtn.style.display = "none";

    giftSection.classList.remove("hidden");
});