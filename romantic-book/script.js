const cover = document.getElementById("cover");
const book = document.getElementById("book");
const controls = document.getElementById("controls");

cover.addEventListener("click", () => {
    cover.style.display = "none";
    book.classList.remove("hidden");
    controls.classList.remove("hidden");
});

const pages = document.querySelectorAll(".page");
let current = 0;

function showPage(index) {
    pages.forEach(page => {
        page.classList.remove("active");
    });

    pages[index].classList.add("active");
}

document.getElementById("next").addEventListener("click", () => {
    if (current < pages.length - 1) {
        current++;
        showPage(current);
    }
});

document.getElementById("prev").addEventListener("click", () => {
    if (current > 0) {
        current--;
        showPage(current);
    }
});

// Swipe Support For Mobile

let startX = 0;
let endX = 0;

document.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e) => {
    endX = e.changedTouches[0].clientX;

    // Swipe Left
    if (startX - endX > 50) {
        if (current < pages.length - 1) {
            current++;
            showPage(current);
        }
    }

    // Swipe Right
    if (endX - startX > 50) {
        if (current > 0) {
            current--;
            showPage(current);
        }
    }
});

// Keyboard Support

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {
        if (current < pages.length - 1) {
            current++;
            showPage(current);
        }
    }

    if (e.key === "ArrowLeft") {
        if (current > 0) {
            current--;
            showPage(current);
        }
    }

});

// Optional Auto Open Animation

window.addEventListener("load", () => {
    console.log("Love Story Book Loaded ❤️");
});
const particleContainer =
document.getElementById("particles");

function createParticle(){

    const particle =
    document.createElement("div");

    particle.classList.add("particle");

    const size =
    Math.random() * 10 + 4;

    particle.style.width =
    size + "px";

    particle.style.height =
    size + "px";

    particle.style.left =
    Math.random() * 100 + "%";

    particle.style.background =
    `rgba(255,255,255,${
        Math.random() * 0.7
    })`;

    particle.style.animationDuration =
    (Math.random() * 8 + 8) + "s";

    particleContainer.appendChild(
        particle
    );

    setTimeout(()=>{
        particle.remove();
    },16000);
}

setInterval(createParticle,250);
function createPetal(){

    const petal =
    document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = "🌹";

    petal.style.left =
    Math.random() * 100 + "%";

    petal.style.animationDuration =
    (Math.random()*5+7)+"s";

    particleContainer.appendChild(
        petal
    );

    setTimeout(()=>{
        petal.remove();
    },12000);
}

setInterval(createPetal,1500);