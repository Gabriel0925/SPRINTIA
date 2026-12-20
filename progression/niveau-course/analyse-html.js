function gererSwitcher(li, dicoResult) {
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
        // on vérifie d'abord si on peut calculer des zones de puissance
        const valueRFTPW = dicoResult?.["keyMetrics"]?.["rFTPw"] ?? undefined
        if (valueRFTPW != undefined) {
            affichageZonesPuissance(dicoResult)
        } else {
            const switcherAllure =document.getElementById("mode-allure")
            if (switcherAllure) {
                switcherAllure.click() // on simule un click sur "Allure" pour empecher le user d'aller dans la puissance
            }
            alert("Pour accéder aux zones de puissance, il faut configurer votre profil et enregistrer votre premier niveau de course.")
        }

    } else {
        affichageZonesAllure(dicoResult)
    }
}

function affichageZonesPuissance(dicoResult) {
    const zoneAllureHTML = document.getElementById("zone-allure")
    if (zoneAllureHTML) {
        zoneAllureHTML.style.display = "none" // pour commencer on masque les zones d'allure
    }

    const zonePuissanceHTML = document.getElementById("zone-puissance")
    const zonePuissance = dicoResult?.["zonePuissance"] ?? undefined
    if (zonePuissanceHTML) {
        // on s'assure que les zones soient bien en display flex
        zonePuissanceHTML.style.display = "flex"

        // on les remplit
        const resultZoneHTML = zonePuissanceHTML.querySelectorAll(".small-zone-result-result")
        if (resultZoneHTML.length > 0) {
            let compteur = 1
            resultZoneHTML.forEach((zone) => {
                const resultForZone = zonePuissance?.[`Zone ${compteur}`] ?? undefined

                if (resultForZone == undefined) {
                    zone.textContent = "-- - --"
                } else {
                    zone.textContent = resultForZone
                }

                compteur +=1
            })
        }
    }

}
function affichageZonesAllure(dicoResult) {
    const zonePuissanceHTML = document.getElementById("zone-puissance")
    if (zonePuissanceHTML) {
        zonePuissanceHTML.style.display = "none" // pour commencer on masque les zones de puissance
    }

    // on affiche les zones d'allure
    const zoneAllureHTML = document.getElementById("zone-allure")
    const zoneAllure = dicoResult?.["zoneAllure"] ?? undefined
    if (zoneAllureHTML) {
        // on s'assure que les zones soient bien en display flex
        zoneAllureHTML.style.display = "flex"

        // on les remplit
        const resultZoneHTML = zoneAllureHTML.querySelectorAll(".small-zone-result-result")
        if (resultZoneHTML.length > 0) {
            let compteur = 1
            resultZoneHTML.forEach((zone) => {
                const resultForZone = zoneAllure?.[`Zone ${compteur}`]?? undefined

                if (resultForZone == undefined) {
                    zone.textContent = "--:-- - --:--"
                } else {
                    zone.textContent = resultForZone
                }

                compteur +=1
            })
        }
    }
}
function initPage(dicoResult) {
    // NIVEAU DE COURSE
    const niveauCourse = dicoResult?.niveauCourse ?? undefined
    const scoreNiveauHTML = document.getElementById("last-level-run")
    if (scoreNiveauHTML) {
        if (niveauCourse == undefined) {
            scoreNiveauHTML.textContent = "--"
        } else {
            scoreNiveauHTML.textContent = niveauCourse.toString().replace(".", ",")
        }
        scoreNiveauHTML.classList.remove("skeleton")
    }

    // ZONE NIVEAU COURSE
    const zoneNiveauCourse = dicoResult?.zoneNiveauCourse ?? undefined
    const zoneNiveauHTML = document.getElementById("zone-level-run")
    if (zoneNiveauHTML) {
        if (zoneNiveauCourse == undefined) {
            zoneNiveauHTML.textContent = "Pas assez de données"
        } else {
            zoneNiveauHTML.textContent = zoneNiveauCourse
        }
        zoneNiveauHTML.classList.remove("skeleton")
    }

    // INTERPRETATION NIVEAU COURSE
    const interpretationNiveauCourse = dicoResult?.interpretationNiveauCourse ?? undefined
    const interpretationNiveauHTML = document.getElementById("interpretation-level-run")
    if (interpretationNiveauHTML) {
        if (interpretationNiveauCourse == undefined) {
            interpretationNiveauHTML.textContent = "Pour obtenir une interprétation veuillez enregistrer votre premier niveau de course."
        } else {
            interpretationNiveauHTML.textContent = interpretationNiveauCourse
        }
        interpretationNiveauHTML.classList.remove("skeleton")
    }

    // KEY METRIC
    const vma = dicoResult?.keyMetrics?.vma ?? undefined
    const vmaHTML = document.getElementById("vma-estimee")
    if (vmaHTML) {
        if (vma == undefined) {
            vmaHTML.textContent = "--"
        } else {
            vmaHTML.textContent = vma.toString().replace(".", ",")
        }
        vmaHTML.classList.remove("skeleton")
    }

    const vo2max = dicoResult?.keyMetrics?.vo2max ?? undefined
    const vo2maxHTML = document.getElementById("vo2max-estimee")
    if (vo2maxHTML) {
        if (vo2max == undefined) {
            vo2maxHTML.textContent = "--"
        } else {
            vo2maxHTML.textContent = vo2max.toString().replace(".", ",")
        }
        vo2maxHTML.classList.remove("skeleton")
    }

    const allureSeuil = dicoResult?.keyMetrics?.allureSeuil ?? undefined
    const allureSeuilHTML = document.getElementById("allure-seuil-estimee")
    if (allureSeuilHTML) {
        if (allureSeuil == undefined) {
            allureSeuilHTML.textContent = "--"
        } else {
            allureSeuilHTML.textContent = allureSeuil
        }
        allureSeuilHTML.classList.remove("skeleton")
    }

    const rFTPw = dicoResult?.keyMetrics?.rFTPw ?? undefined
    const rFTPwHTML = document.getElementById("rFTPw-estimee")
    if (rFTPwHTML) {
        if (rFTPw == undefined) {
            rFTPwHTML.textContent = "--"
            // Quand il n'y a pas de données pour la rFTPw il faut que le user configure son profil et/ou ajoute des données dans le level run
            rFTPwHTML.addEventListener("click", () => {
                alert("Pour estimer la rFTPw, veuillez configurer votre profil et/ou ajouter des données dans le niveau de course.")
            })
        } else {
            rFTPwHTML.textContent = rFTPw.toString().replace(".", ",")
        }
        rFTPwHTML.classList.remove("skeleton")
    }

    // PREDICTEUR DE COURSE
    const time400mHTML = document.getElementById("time-400m")
    const time400m = dicoResult?.["predictCourse"]?.["400m"] ?? undefined
    if (time400mHTML) {
        if (time400m == undefined) {
            time400mHTML.textContent = "--"
        } else {
            time400mHTML.textContent = time400m
        }
        time400mHTML.classList.remove("skeleton")
    }

    const time800mHTML = document.getElementById("time-800m")
    const time800m = dicoResult?.["predictCourse"]?.["800m"] ?? undefined
    if (time800mHTML) {
        if (time800m == undefined) {
            time800mHTML.textContent = "--"
        } else {
            time800mHTML.textContent = time800m
        }
        time800mHTML.classList.remove("skeleton")
    }

    const time1kmHTML = document.getElementById("time-1km")
    const time1km = dicoResult?.["predictCourse"]?.["1km"] ?? undefined
    if (time1kmHTML) {
        if (time1km == undefined) {
            time1kmHTML.textContent = "--"
        } else {
            time1kmHTML.textContent = time1km
        }
        time1kmHTML.classList.remove("skeleton")
    }

    const time5kmHTML = document.getElementById("time-5km")
    const time5km = dicoResult?.["predictCourse"]?.["5km"] ?? undefined
    if (time5kmHTML) {
        if (time5km == undefined) {
            time5kmHTML.textContent = "--"
        } else {
            time5kmHTML.textContent = time5km
        }
        time5kmHTML.classList.remove("skeleton")
    }

    const time10kmHTML = document.getElementById("time-10km")
    const time10km = dicoResult?.["predictCourse"]?.["10km"] ?? undefined
    if (time10kmHTML) {
        if (time10km == undefined) {
            time10kmHTML.textContent = "--"
        } else {
            time10kmHTML.textContent = time10km
        }
        time10kmHTML.classList.remove("skeleton")
    }

    const timeSemiHTML = document.getElementById("time-semi-marathon")
    const timeSemi = dicoResult?.["predictCourse"]?.["Semi-marathon"] ?? undefined
    if (timeSemiHTML) {
        if (timeSemi == undefined) {
            timeSemiHTML.textContent = "--"
        } else {
            timeSemiHTML.textContent = timeSemi
        }
        timeSemiHTML.classList.remove("skeleton")
    }

    const timeMarathonHTML = document.getElementById("time-marathon")
    const timeMarathon = dicoResult?.["predictCourse"]?.["Marathon"] ?? undefined
    if (timeMarathonHTML) {
        if (timeMarathon == undefined) {
            timeMarathonHTML.textContent = "--"
        } else {
            timeMarathonHTML.textContent = timeMarathon
        }
        timeMarathonHTML.classList.remove("skeleton")
    }

    affichageZonesAllure(dicoResult)
}
function verifcationURL() {
    const urlParams = window.location.search // exemple : ?param1=value1&param2=value2
    const tableauParams = urlParams.split("?") // exemple : ["", "param1=value1&param2=value2"]
    if (tableauParams.length == 2) {
        if (tableauParams[1] == "levelrunregister") {
            logoDynamique("IMPRESSIONANT")
        }
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    const dicoResult = await algorithmeNiveauCourse()
    initPage(dicoResult)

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
                gererSwitcher(li, dicoResult) // appel de la fonction pour gérer le switcher lors du clic sur une option
            })
        })
    }

    verifcationURL()
})