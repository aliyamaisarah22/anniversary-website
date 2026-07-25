const reasons = [
    "Sebab awak selalu ada untuk saya walaupun saya selalu kasar dengan awak.",
    "Sebab awak selalu sabar dengan perangai saya.",
    "Sebab awak buat saya rasa dihargai.",
    "Sebab awak buat saya rasa tenang walaupun kadang-kadang stress.",
    "Sebab awak selalu support apa yang saya buat.",
    "Sebab awak sentiasa buat hari saya lebih baik.",
    "Sebab awak terima saya seadanya.",
    "Sebab setiap kenangan dengan awak sangat bermakna.",
    "Sebab awak sentiasa percaya dekat saya.",
    "Sebab saya tak pernah menyesal memilih awak. ❤️"
];

const reason = document.getElementById("reason");
const number = document.getElementById("number");
const nextBtn = document.getElementById("nextBtn");

let index = 0;

nextBtn.onclick = function () {

    if (index < reasons.length - 1) {

        index++;

        reason.style.opacity = "0";

        setTimeout(function () {

            reason.innerHTML = reasons[index];
            number.innerHTML = (index + 1) + " / " + reasons.length;

            reason.style.opacity = "1";

        }, 300);

        if (index === reasons.length - 1) {
            nextBtn.innerHTML = "Final Surprise ❤️";
        }

    } else {

        window.location.href = "ending.html";

    }

};