function createSpan(divSapinNoel, i, symbole) {
    const div = document.createElement("div")

    if (symbole == "★") {
        const eltEtoileSapin = document.createElement("span")
        eltEtoileSapin.classList.add("etoile-sapin")
        eltEtoileSapin.textContent = symbole

        const eltBr = document.createElement("br")

        eltEtoileSapin.appendChild(eltBr)
        div.appendChild(eltEtoileSapin)

    } else {
        let nbEtoileInThisLine = 1+i*2

        for (let i2 = 0; i2<nbEtoileInThisLine ;i2++) {
            const eltSpan = document.createElement("span")
            eltSpan.classList.add("animation")
            eltSpan.textContent = symbole

            // delay de l'animation aléatoire, entre 0 et 1.5s car "Math.random()" renvoie une nombre entre 0 et 1
            eltSpan.style.animationDelay = Math.random()*1.5+"s"

            div.appendChild(eltSpan)    
        }
    }

    divSapinNoel.appendChild(div)
}

document.addEventListener("DOMContentLoaded", function() {
    const divSapinNoel = document.getElementById("sapin-noel")

    if (divSapinNoel) {
        // on fait les branches de bases
        for (let i=0; i<10; i++) {
            // on met létoile sur le sapin
            if (i==0) {
                createSpan(divSapinNoel, i, "★")
            } else {
                createSpan(divSapinNoel, i, "*")
            }
        }

        // on fait le socle
        const eltTroncSapin = document.createElement("span")
        eltTroncSapin.classList.add("tronc-sapin")
        eltTroncSapin.textContent = "| | |"
        divSapinNoel.appendChild(eltTroncSapin)
    }
})