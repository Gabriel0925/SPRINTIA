document.addEventListener("DOMContentLoaded", () => {
    const containerBoxAllure = document.querySelector(".container-box zone-allure")
    if (containerBoxAllure) {containerBoxAllure.style.display='none'}

    const segmentedButtonEvolution = document.getElementById("segmented-button-evolution")
    if (segmentedButtonEvolution) {segmentedButtonEvolution.addEventListener("click", () => {window.location.href = 'niveau-course-evolution.html'})}
        
    verificationURL() // pour lancer le logo dynamique quand le user a enregistré un niveau de course
    displayOnScreenLevelRun()
})