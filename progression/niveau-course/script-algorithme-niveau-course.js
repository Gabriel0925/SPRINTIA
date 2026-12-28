// LEVEL RUN (ALGO PROPRIETAIRE)
function levelRun(distance) {
    if (distance == undefined) {return undefined}

    const distanceMin = 1000
    const distanceMax = 3900
    const distanceMetres = distance*1000

    if (distanceMetres <= distanceMin) {
        return 20 // niveau minimum
    } else if (distanceMetres >= distanceMax) {
        return 100 // niveau maximum
    } else {
        return Number((20+((distanceMetres-distanceMin)/(distanceMax-distanceMin))*80).toFixed(1))
    }
}
function calculDistanceLevel(levelRunUser) {
    if (levelRunUser == undefined) {return undefined}

    const distanceMin = 1000
    const distanceMax = 3900

    return Math.floor(distanceMin+((levelRunUser-20)/80)*(distanceMax-distanceMin))
}
function zoneLevel(levelRunUser) {
    const dicoZone = {36:"Débutant·e", 52:"Intermédiaire", 68:"Avancé·e", 84:"Supérieur·e", 100:"Expert·e"}

    if (levelRunUser != undefined) {
        for (const [key, value] of Object.entries(dicoZone)) {
            if (levelRunUser <= key) {
                return value
            }
        }
    } else {
        return "Pas assez de données"
    }
}
function interpretationZoneLevel(zone) {
    const dicoInterpretation = {
        "Débutant·e": "Vous débutez en course à pied.",
        "Intermédiaire": "Vous avez une certaine expérience en course à pied.",
        "Avancé·e": "Vous êtes un coureur régulier et expérimenté.",
        "Supérieur·e": "Vous avez un niveau élevé en course à pied.",
        "Expert·e": "Vous êtes un coureur très expérimenté et performant.",
        "Pas assez de données": "Pas débloquer le niveau de course, veuillez ajouter un niveau de course."
    }
    
    return dicoInterpretation[zone]
}

// KEY METRIC (VMA, VO2MAX, Allure Seuil,...)
function estimateVMA(distance) {
    if (distance != undefined) {
        const distanceMetres = distance*1000 // conversion de la distance en m
        return Number((distanceMetres/200/0.9).toFixed(1))
    } else {
        return undefined
    }
}
function estimateVO2max(vma) {
    if (vma != undefined) {
        return Number((vma*3.5).toFixed(1))
    } else {
        return undefined
    }
}
function estimateAllureSeuil(vma) {
    if (vma == undefined) {return undefined}

    // on prend 85% de la VMA estimée (c'est le standart dans les plans d'entrainement)
    const vitesseSeuil = vma*0.85 // en km/h
    const tempsDecimal = 60/vitesseSeuil

    // on convertit le temps decimal en min:sec
    const minAllureSeuil = Math.floor(tempsDecimal) // on recup la partie entiere du temps décimal
    let secAllureSeuil = Math.round((tempsDecimal-minAllureSeuil)*60) // on obtient les secondes
    secAllureSeuil = secAllureSeuil.toString().padStart(2, "0") // pour obtenir 09 au lieu de 9
    
    return minAllureSeuil+":"+secAllureSeuil
}
async function estimateRFTPW(vo2max) {
    if (vo2max != undefined) {
        let rFTPw = (vo2max*0.82)/11.5 // formule de Stryd ou les équations de Daniels & Scardina
        // détermination du poid du user
        const dataProfilUser = await db.profil.toArray()
        let poidsUser = 0
        // si le user a configuré son profil alors on pourra calculer le rFTPw si il l'a pas config alors ça fera rFTPw*0 et si c'est égale à 0 on affiche "--"
        if (dataProfilUser.length > 0) {poidsUser = Number(dataProfilUser[0].poids)}

        rFTPw = Number((rFTPw*poidsUser).toFixed(1))
        if (rFTPw == 0) {return undefined} else {return rFTPw}
    } else {
        return undefined
    }
}
async function keyMetric(distance) {
    if (distance == undefined) {return undefined}

    // Appelle au fonction
    const vmaEstimee = estimateVMA(distance)
    const vo2maxEstimee = estimateVO2max(vmaEstimee)
    const allureSeuilEstimee = estimateAllureSeuil(vmaEstimee)
    const rFTPwEstimee = await estimateRFTPW(vo2maxEstimee)

    return {
        vma: vmaEstimee,
        vo2max: vo2maxEstimee,
        allureSeuil: allureSeuilEstimee,
        rFTPw: rFTPwEstimee
    }
}

// PREDICTEUR DE COURSE
function predicteurCourse(vma) {
    if (vma == undefined) {
        return {
            "400m": undefined,
            "800m": undefined,
            "1km": undefined,
            "5km": undefined,
            "10km": undefined,
            "Semi-marathon": undefined,
            "Marathon": undefined
        }
    }

    const coef = [0.97, 0.84, 0.80, 0.74, 0.68] // coef pour un coureur équillibré
    
    // estimation des temps de course
    let time400m = 0.4/(vma*coef[0]) // "(vmaEstimee*coef[0])" pour calculer la vitesse moyenne
    let time800m = 0.8/(vma*coef[0])
    let time1km = 1/(vma*coef[0])
    let time5km = 5/(vma*coef[1]) //
    let time10km = 10/(vma*coef[2])
    let timeSemiMarathon = 21.0975/(vma*coef[3])
    let timeMarathon = 42.195/(vma*coef[4])

    const tableauTime = [dureeFormatee(time400m*60, null), dureeFormatee(time800m*60, null), dureeFormatee(time1km*60, null), dureeFormatee(time5km*60, null),
        dureeFormatee(time10km*60, null), dureeFormatee(timeSemiMarathon*60, null), dureeFormatee(timeMarathon*60, null)] // conversion des secondes en minutes

    return {
        "400m": tableauTime[0],
        "800m": tableauTime[1],
        "1km": tableauTime[2],
        "5km": tableauTime[3],
        "10km": tableauTime[4],
        "Semi-marathon": tableauTime[5],
        "Marathon": tableauTime[6]
    }
}

// ZONES DE COURSE
function conversionAllure(vitesse) {
    // extraction des minutes, secondes
    let minutes = Math.floor(vitesse)
    let secondes = Math.round((vitesse-minutes)*60)
    if (secondes === 60) {secondes = 0; minutes += 1}

    return [minutes, secondes]
}
function calculZoneAllure(vma) {
    if (vma == undefined) {
        return {
            "Zone 1": undefined,
            "Zone 2": undefined,
            "Zone 3": undefined,
            "Zone 4": undefined,
            "Zone 5": undefined
        }
    }

    const coefAllure = [0.65, 0.75, 0.85, 0.95, 0.95] // coef pour les différentes allures
    let memoireLastLap = 0
    let memoire2LastLap = 0
    let compteur = 0
    let dicoResult = {}

    for (const elt of coefAllure) {
        // gestion du cas où les secondes sont égales à -1 (exemple : 5:-1)
        if (memoire2LastLap == -1) {
            memoireLastLap = memoireLastLap-1 // on eleve 1 au min ce qui donne 4:-1
            memoire2LastLap = 59 // on remplace -1 par 59 donc -> 4:59
        }

        // gestion de la dernière zone d'allure : "< 3:44 /km"
        if (compteur == coefAllure.length-1) {
            const resultClean = "< " + memoireLastLap + ":" + (memoire2LastLap+1).toString().padStart(2, "0") // mise en forme différente
            dicoResult["Zone " + (compteur+1)] = resultClean // ajout au dico des results

            break // on arrete la boucle car c'était le dernier coef
        }

        // pour la manière normale
        const resultFinZone = 60/(vma*elt) // calcul de la fin de la zone concernée grâce au tableau
        let minutesSecondesZone = conversionAllure(resultFinZone)
        dicoResult["Zone " + (compteur+1)] = minutesSecondesZone[0] + ":" + minutesSecondesZone[1].toString().padStart(2, "0")

        if (compteur == 0) {
            dicoResult["Zone " + (compteur+1)] = "> " + minutesSecondesZone[0] + ":" + minutesSecondesZone[1].toString().padStart(2, "0")
        } else {
            // préparation d'un résultat clean pour l'afficher par la suite
            const resultClean = memoireLastLap + ":" + memoire2LastLap.toString().padStart(2, "0") + " - " + minutesSecondesZone[0] + ":" + minutesSecondesZone[1].toString().padStart(2, "0")
            dicoResult["Zone " + (compteur+1)] = resultClean // affichage 
        }

        // incrémentation & mise en mémoire
        memoireLastLap = minutesSecondesZone[0]
        memoire2LastLap = minutesSecondesZone[1]-1
        compteur+=1
    }

    return dicoResult
}
function calculZonePuissance(rFTPw) {
    if (rFTPw == undefined || rFTPw <= 0) {
        return {
            "Zone 1": undefined,
            "Zone 2": undefined,
            "Zone 3": undefined,
            "Zone 4": undefined,
            "Zone 5": undefined,
            "Zone 6": undefined,
            "Zone 7": undefined
        }
    }

    const tableauCoef = [0.8, 0.88, 0.95, 1.05, 1.15, 1.28, 1.28]
    let memoireLastLap = 0
    let compteur = 0
    let dicoResult = {}

    for (const elt of tableauCoef) {
        // Gestion de la derniere zone (zone 7)
        if (compteur == tableauCoef.length-1) {
            const resultClean = "> " + memoireLastLap
            dicoResult["Zone " + (compteur+1)] = resultClean
            break // on arrete la boucle car c'était le dernier coef
        }

        // Pour les zones normales (zones 1 à 6)
        const resultFinZone = Math.round(rFTPw*elt)
        const resultClean = (memoireLastLap+1) + " - " + resultFinZone
        dicoResult["Zone " + (compteur+1)] = resultClean

        // Incrémentation & mise en mémoire
        memoireLastLap = resultFinZone
        compteur+=1
    }
    return dicoResult
}


// FIND LAST DATA
async function lastDataUser() {
    const dataUser = await db.niveau_course.orderBy("date")
                            .reverse() // pour recup le dernier level et non le premier
                            .limit(1) // on limite à 1 pour récup le dernier level
                            .toArray() || []

    if (dataUser.length == 0) {
        return undefined
    } else {
        return dataUser[0]
    }
}

// POUR RECUP TOUS LES RESULTATS
async function algorithmeNiveauCourse() {
    // RECUP DES DERNIERES DATAS DU USER
    const lastData = await lastDataUser()

    // RECUP DU NIVEAU DE COURSE + ZONE + INTERPRETATION
    const niveauCourse = levelRun(lastData?.distance ?? undefined) // distance en mètres
    const zoneNiveauCourse = zoneLevel(niveauCourse)
    const interpretationNiveauCourse = interpretationZoneLevel(zoneNiveauCourse)

    // KEY METRICS (VMA, VO2MAX,...)
    const dicoKeyMetrics = await keyMetric(lastData?.distance ?? undefined)

    // PREDICTEUR COURSE
    const dicoPredictCourse = predicteurCourse(dicoKeyMetrics?.["vma"] ?? undefined)

    // ZONE ALLURE & PUISSANCE
    const zoneAllure = calculZoneAllure(dicoKeyMetrics?.["vma"] ?? undefined)
    const zonePuissance = calculZonePuissance(dicoKeyMetrics?.["rFTPw"] ?? undefined)

    return {
        "niveauCourse": niveauCourse,
        "zoneNiveauCourse": zoneNiveauCourse,
        "interpretationNiveauCourse": interpretationNiveauCourse,

        "keyMetrics": dicoKeyMetrics,
        "predictCourse": dicoPredictCourse,

        "zoneAllure": zoneAllure,
        "zonePuissance": zonePuissance
    }
}