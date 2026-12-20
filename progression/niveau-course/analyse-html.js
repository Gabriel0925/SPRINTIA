function gererSwitcher(li) {
    const mode = li.textContent.replace("✓ ", "")
    // on deselect le li actif
    const liSelected = document.querySelector(".mode-switcher-pop-up li.selected")
    if (liSelected) {
        liSelected.classList.remove("selected")
        // on supprime la coche "✓" de l'ancienne option
        liSelected.textContent = liSelected.textContent.replace("✓ ", "")
    }
    
    // on select le nouveau li
    if (li) {
        li.classList.add("selected")
        // on ajoute la petite coche "✓" au début
        li.textContent = "✓ " + li.textContent
    }

    // et on change le texte du switcher
    const pSwitcher = document.querySelector("#switcher p")
    if (pSwitcher) {
        pSwitcher.textContent = mode.replace("✓ ", "")
    }

    if (mode != "Allure") {
        zonesPuissance('--')
    } else {
        zonesAllure('--')
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const containerBoxAllure = document.querySelector(".container-box .zone-allure")
    if (containerBoxAllure) {containerBoxAllure.style.display='none'}

    const segmentedButtonEvolution = document.getElementById("segmented-button-evolution")
    if (segmentedButtonEvolution) {segmentedButtonEvolution.addEventListener("click", () => {window.location.href = 'niveau-course-evolution.html'})}

    // SWITCHER
    const switcher = document.getElementById("switcher")
    const popUpSwitcher = document.querySelector(".mode-switcher-pop-up")
    if (switcher && popUpSwitcher) {
        // ouverture/fermeture en fonction du click et fermeture du pop-up lors d'un clic sur la page
        document.addEventListener("click", (event) => {
            const target = event.target
            if (!(target instanceof Element)) return // pour s'assurer que le target est bien un élément HTML

            if (switcher.contains(target)) {
                popUpSwitcher.classList.toggle("open") // si le pop-up est ouvert, on le ferme, sinon on l'ouvre
            } else if (!popUpSwitcher.contains(target)) {
                popUpSwitcher.classList.remove("open")
            }
        })

        // Fermeture lors du scroll
        window.addEventListener("scroll", () => {
            if (popUpSwitcher.classList.contains("open")) {
                popUpSwitcher.classList.remove("open")
            }
        })
    }
    // on met des addevenlister pour les options du switcher
    const liSwitcher = document.querySelectorAll(".mode-switcher-pop-up li")
    if (liSwitcher.length > 0) {
        liSwitcher.forEach(li => {
            li.addEventListener("click", () => {
                gererSwitcher(li) // appel de la fonction pour gérer le switcher lors du clic sur une option
            })
        })
    }

    verificationURL() // pour lancer le logo dynamique quand le user a enregistré un niveau de course
    displayOnScreenLevelRun()
})