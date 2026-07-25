const loveBtn = document.getElementById("loveBtn");
const finalText = document.getElementById("finalText");
const theEnd = document.getElementById("theEnd");
const heartsContainer = document.getElementById("heartsContainer");

loveBtn.onclick = function(){

    loveBtn.style.display = "none";

    createHearts();

    typeWriter(
        "Forever & Always. Thank you for being my favourite person. Happy Anniversary Sayanggg ❤️",
        finalText
    );

    setTimeout(function(){

        theEnd.innerHTML = "The End... But Our Story Never Ends ❤️";

        theEnd.style.opacity = "1";

    },7000);

};


function typeWriter(text, element){

    let i = 0;

    element.innerHTML = "";

    let typing = setInterval(function(){

        if(i < text.length){

            element.innerHTML += text.charAt(i);

            i++;

        }else{

            clearInterval(typing);

        }

    },45);

}


function createHearts(){

    let total = 60;

    for(let i=0;i<total;i++){

        setTimeout(function(){

            const heart = document.createElement("div");

            heart.innerHTML = "❤️";

            heart.classList.add("flying-heart");

            heart.style.left = Math.random()*100+"vw";

            heart.style.bottom = "-50px";

            heart.style.fontSize = (20+Math.random()*25)+"px";

            heartsContainer.appendChild(heart);

            setTimeout(function(){

                heart.remove();

            },4000);

        },i*100);

    }

}