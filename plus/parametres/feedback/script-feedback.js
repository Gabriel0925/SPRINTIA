function copyMyEmail() {
    navigator.clipboard.writeText("sprintia09@gmail.com").then(async() => {
        logoDynamique("Copié !")

    }).catch(error => {
        console.log(error)
        alert("Une erreur s'est produite lors de la copie du mon adresse mail dans votre papier presse.")
        return
    })
}

document.addEventListener("DOMContentLoaded", () => {
    const copyButton = document.getElementById("copy-email")
    if (copyButton) {copyButton.addEventListener("click", copyMyEmail)}
})