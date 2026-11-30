function createSpan(divSapinNoel, i, symbole) {
    const eltSpan = document.createElement("span")
    eltSpan.classList.add("animation")
    eltSpan.textContent = symbole.repeat(1+i*2)

    const eltBr = document.createElement("br")

    eltSpan.appendChild(eltBr)
    divSapinNoel.appendChild(eltSpan)
}

document.addEventListener("DOMContentLoaded", function() {
    const divSapinNoel = document.getElementById("sapin-noel")

    if (divSapinNoel) {
        // on fait les branches de bases
        for (let i=0; i<10; i++) {
            // on met létoile sur le sapin
            if (i==0) {
                createSpan(divSapinNoel, i, "⭐")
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