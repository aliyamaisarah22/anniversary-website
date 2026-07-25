const envelope = document.getElementById("envelope");
const letterCard = document.getElementById("letterCard");
const bgMusic = document.getElementById("bgMusic");


if(envelope){

    envelope.onclick = function(){

        envelope.style.display = "none";

        letterCard.style.display = "block";


        // mula lagu dengan volume kosong
        bgMusic.volume = 0;

        bgMusic.play();


        // fade in lagu
        let volume = 0;

        let fadeIn = setInterval(function(){

            if(volume < 1){

                volume += 0.05;

                bgMusic.volume = volume;

            } else {

                clearInterval(fadeIn);

            }

        }, 200);

    }

}