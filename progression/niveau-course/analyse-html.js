document.addEventListener("DOMContentLoaded", () => {
    const containerBoxAllure = document.querySelector(".container-box zone-allure")
    if (containerBoxAllure) {containerBoxAllure.style.display='none'}

    const segmentedButtonEvolution = document.getElementById("segmented-button-evolution")
    if (segmentedButtonEvolution) {segmentedButtonEvolution.addEventListener("click", () => {window.location.href = 'niveau-course-evolution.html'})}
        

    const switcher=document.getElementById("switcher")
    if (switcher) {
        switcher.addEventListener("click", () => {
            const popUpSwitcher = document.querySelector(".mode-switcher-pop-up")
            if (popUpSwitcher && popUpSwitcher.classList.contains("open")) {
                popUpSwitcher.classList.remove("open")
            } else if (popUpSwitcher) {
                popUpSwitcher.classList.add("open")
            }
        })
    }

    verificationURL() // pour lancer le logo dynamique quand le user a enregistré un niveau de course
    displayOnScreenLevelRun()
})