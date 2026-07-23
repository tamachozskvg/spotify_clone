// Seleção de elementos
const ulSubContainer = document.querySelectorAll("li#ul-sub-container ul");
const playBtn = document.querySelectorAll("li.play-btn");

// Eventos
ulSubContainer.forEach((hover) => {
    hover.addEventListener("mouseover", () => {
        const btn = hover.querySelector(".play-btn");
            if(btn) {
                btn.classList.remove("none");
            }
    })
})

ulSubContainer.forEach((hover) => {
    hover.addEventListener("mouseout", () => {
        const btn = hover.querySelector(".play-btn");
        if (btn) {
            btn.classList.add("none");
        }
    })
})


// ulSubContainer.addEventListener("mouseout", botaoPlayerOut);