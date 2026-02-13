document.querySelectorAll(".card").forEach(card=>{

    card.onclick = () => {

        document.querySelectorAll(".gift-card").forEach(c=>c.classList.remove("active"));

        card.classList.add("active");

    };

});