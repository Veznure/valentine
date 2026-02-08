let rejectCount = 0;

const messages = [
    "Are you sure?",
    "Really sure?",
    "Dalii naaaaa",
    "Papanseen",
    "Last chance?",
    "Still no?",
    "Nyak",
    "Last na talaga",
    "Last na last n tlga",
    "okey bye",
    "last n tlga pag ayaw mo ediwow",
    "Dika makakawala boi"
];

const rejectGifs = [
    "sure.gif",
    "really_sure.gif",
    "dali.gif",
   "ano.gif",
   "last.gif",
   "still_no.gif",
   "nyak.gif",
   "last1.gif",
   "last2.gif",
   "bye.gif",
   "last3.gif",
    "escape.gif"

];

function reject() {
    const question = document.getElementById("question");
    const gif = document.getElementById("gif");

    question.innerText = messages[rejectCount % messages.length];

    gif.style.display = "block"; // show gif
    gif.src = rejectGifs[rejectCount % rejectGifs.length];

    rejectCount++;
}

function accept() {
    const container = document.querySelector(".container");

    container.innerHTML = `
        <h1>Hooray! ❤️ You're my Valentine!</h1>
        <img src="yes.gif" class="gif">
    `;

    startConfetti();
}

function startConfetti() {
    setInterval(() => {
        confetti({
            particleCount: 50,
            angle: 60,
            spread: 80,
            origin: { x: 0 }
        });

        confetti({
            particleCount: 50,
            angle: 120,
            spread: 80,
            origin: { x: 1 }
        });
    }, 200);
}