const pSapinNoel = document.getElementById("sapin-noel")

function generateSapinNoel(nbEtoile) {
    let espace = " "
    let etoile = "*"

    for (let i=1; i<=nbEtoile; i++) {
        pSapinNoel.textContent += espace.repeat(nbEtoile-i)+etoile.repeat(i)+"\n"
    }
}

generateSapinNoel(15)