const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        card.classList.toggle("indisponivel");

    });

});

const btn = document.getElementById("fullscreenBtn");

btn.addEventListener("click", async () => {

    if(!document.fullscreenElement){

        await document.documentElement.requestFullscreen();

    }else{

        await document.exitFullscreen();

    }

});