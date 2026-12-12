// dico des interpretation
const interpretationBienveillant = {
    "1": "Je n'ai pas encore assez de données pour calculer ton indulgence de course. J'ai hâte que tu enregistres ton premier entraînement de course (en enregistrant une distance) dans SPRINTIA pour qu'on analyse ça ensemble.", 
    "2": "Tu cours moins depuis 7 jours, c'est dommage ! Si c'est un choix profite-en pour te reposer ou travailler d'autres aspects de la course comme le renforcement ou de la mobilité.", 
    "3": "Parfait ! Tu progresses grâce à ta régularité ainsi qu'à ta discipline, continue comme ça pour booster tes performances. Pour maximiser ta progression, pense toujours à varier tes allures d'entraînement.", 
    "4": "Attention, tu cours bien plus que d'habitude ! Si tu continues sur ce rythme tu risques de te blesser. P'tit conseil, réduis ton volume d'entraînement."
}
const interpretationStrictMotivant = {
    "1": "Je n'ai pas encore assez de données pour calculer ton indulgence de course. J'ai hâte que tu enregistres ton premier entraînement de course (en enregistrant une distance) dans SPRINTIA pour qu'on analyse ça ensemble.", 
    "2": "Tu cours moins depuis 7 jours. Fais attention si tu continues sur cette voie, tu risques de perdre du niveau rapidement ! Petit conseil pour limiter la casse, fais du renforcement.", 
    "3": "Parfait ! Tu progresses grâce à ta régularité. La régularité c'est la clé de la réussite donc, continue comme ça pour progresser. Mais attention, le plus dur n'est pas de progresser mais de continuer à progresser.", 
    "4": "Tu cours bien plus que d'habitude ! Si tu veux te blesser, tu es sur la bonne voie, ne joue pas avec le feu, arrête de courir pendant quelques jours, pour revenir plus fort."
}
const interpretationCopain = {
    "1": "Je n'ai pas encore assez de données pour calculer ton indulgence de course. J'ai hâte que tu enregistres ton premier entraînement de course (en enregistrant une distance) dans SPRINTIA pour qu'on analyse ça ensemble.", 
    "2": "Tu cours moins depuis 7 jours. Essaie de courir un peu plus, ne te relâche pas, sinon tu vas finir par perdre tout ton niveau et crois moi, tu vas t'en vouloir une fois qu'il sera trop tard.", 
    "3": "Bravo ! Tu progresses grâce à ton sérieux, ta concentration et ta détermination à toujours donner le meilleur de toi-même. Pour continuer à progresser, pense toujours à varier tes allures d'entraînement.", 
    "4": "Attention, tu cours bien plus que d'habitude ! J'ai l'impression que tu aimes un peu trop courir en ce moment, c'est bien, mais attention : sans progressivité, plus tu risques de te blesser."
}
const interpretationMorduStats = {
    "1": "Je n'ai pas encore assez de données pour calculer ton indulgence de course. J'ai hâte que tu enregistres ton premier entraînement de course (en enregistrant une distance) dans SPRINTIA pour qu'on analyse ça ensemble.", 
    "2": "Ton volume des 7 derniers jours est en-dessous de ta moyenne hebdomadaire sur 28 jours. Attention à ne pas trop te relâcher, c'est en étant régulier qu'on progresse en course à pied.", 
    "3": "Tu es vraiment précis : ton kilométrage des 7 derniers jours est dans ta fourchette d'indulgence de course ! Grâce à ça, tu progresses tout en préservant tes articulations.", 
    "4": "Tu es au-dessus de ta fourchette d'indulgence ! En augmentant ton volume plus que le seuil recommandé, tu risques d'abîmer tes articulations et de te blesser. Pour les prochains jours, lève le pied !"
}
const dicoFouchetteIndulgence = { // pour les coefficients des tranches pr la distance hebdo conseillée
    "occasionnel": [
        // très prudent pour les occasionnels car les articulations et les tendons ne sont pas habitués
        [1.05, 1.02, 1.00, 0.98, 0.95],
        [1.20, 1.15, 1.10, 1.05, 1.02]
    ],
    "regulier": [
        // régle des 10-15% pr les coureurs réguliers
        [1.10, 1.08, 1.05, 1.02, 1.00], 
        [1.25, 1.20, 1.15, 1.12, 1.10]
    ],
    "confirme": [
        // bonne capacité de récup donc tranche plus large et plus ambitieuse
        [1.15, 1.12, 1.10, 1.08, 1.05],
        [1.30, 1.25, 1.20, 1.18, 1.15]
    ],
}

async function RecupData() {
    // recup des datas d'entrainements
    let HistoriqueWorkoutDB = await db.entrainement.toArray()

    // Trier par date 
    HistoriqueWorkoutDB.sort((element1, element2) => { // En js on peut comparer 2 dates comme des maths
        if (element1.date < element2.date) return -1
        if (element1.date > element2.date) return 1
    })

    let TableauDate = HistoriqueWorkoutDB.map(elementDB => elementDB.date)
    let TableauSport = HistoriqueWorkoutDB.map(elementDB => elementDB.sport)
    let TableauDistance = HistoriqueWorkoutDB.map(elementDB => elementDB.distance)

    // setting date
    const dateActuelle = new Date()

    let dateMoins7J = createObjetDate(7)
    let dateMoins14J = createObjetDate(14)
    let dateMoins21J = createObjetDate(21)
    let dateMoins28J = createObjetDate(28)

    // Initialisation pour la boucle
    let compteur = 0
    let DistanceWorkout = 0
    let Tableau7J = []
    let Tableau14J = []
    let Tableau21J = []
    let Tableau28J = []
    let firstWorkoutFind = false
    let fisrtWorkoutRunning = ""

    TableauDate.forEach(elementDate => {
        // recup de la distance du workout
        DistanceWorkout = TableauDistance[compteur]

        // ---- Pour l'algorithme de lissage ----
        if (TableauSport[compteur] == "Course" && firstWorkoutFind == false) {
            fisrtWorkoutRunning = elementDate // on sauvegarde la date du premier entraînement de running
            firstWorkoutFind = true // on met sur true pour eviter qu'au prochain tour de la boucle la variable fisrtWorkout soit écrasée par une autre
        }
        // ---- Fin ----

        if (elementDate >= dateMoins7J) {
            if (TableauSport[compteur] == "Course") {
                if (DistanceWorkout != null || DistanceWorkout != undefined) {
                    if (!isNaN(Number(DistanceWorkout))) {
                        Tableau7J.push(Number(DistanceWorkout))
                    }
                }
            }
        } else if (elementDate >= dateMoins14J) {
            if (TableauSport[compteur] == "Course") {
                if (DistanceWorkout != null || DistanceWorkout != undefined) {
                    if (!isNaN(Number(DistanceWorkout))) {
                        Tableau14J.push(Number(DistanceWorkout))
                    }
                }
            }
        } else if (elementDate >= dateMoins21J) {
            if (TableauSport[compteur] == "Course") {
                if (DistanceWorkout != null || DistanceWorkout != undefined) {
                    if (!isNaN(Number(DistanceWorkout))) {
                        Tableau21J.push(Number(DistanceWorkout))
                    }
                }
            }
        } else if (elementDate >= dateMoins28J) {
            if (TableauSport[compteur] == "Course") {
                if (DistanceWorkout != null || DistanceWorkout != undefined) {
                    if (!isNaN(Number(DistanceWorkout))) {
                        Tableau28J.push(Number(DistanceWorkout))
                    }
                }
            }
        }

       compteur += 1 
    });

    // ---- algorithme de lissage ----
    // si le user a moins de 28 jours de datas sur SPRINTIA alors au lieu de diviser par 4 la distance28j on divise par le nombre de semaine ou le user a de la datas
    // pour voir le calul de distance28j/nbSemaine voir la fonction CalculIndulgence()
    let nbSemaine = 4
    if (fisrtWorkoutRunning) {
        let dateFirstRunning = new Date(fisrtWorkoutRunning) // on créer un object date pour avoir les millisecondes

        let differenceMillisecondes = dateActuelle-dateFirstRunning
        // conversion des millisecondes en jours
        let differenceJ = Math.floor(differenceMillisecondes/(1000*60*60*24))

        nbSemaine = Math.ceil(differenceJ/7)
    }

    // 2 sécurités
    if (nbSemaine > 4) {nbSemaine = 4}
    else if (nbSemaine < 1) {nbSemaine = 1}

    // init pour la somme
    let Distance7J = 0
    let Distance14J = 0
    let Distance21J = 0
    let Distance28J = 0

    // passons a la somme
    Tableau7J.forEach(element => {
        Distance7J += element
    });
    Tableau14J.forEach(element => {
        Distance14J += element
    });
    Tableau21J.forEach(element => {
        Distance21J += element
    });
    Tableau28J.forEach(element => {
        Distance28J += element
    });

    genererGraphiqueLine(["S-4", "S-3", "S-2", "S-1"], [Number(Distance28J).toFixed(2), Number(Distance21J).toFixed(2), Number(Distance14J).toFixed(2), Number(Distance7J).toFixed(2)])

    // Affichage dans "Distance réel sur 7J"
    document.getElementById("reponse-algo-allure").textContent = Number(Distance7J).toFixed(1).replace(".", ",") + " km"
    document.getElementById("reponse-algo-allure").classList.remove("skeleton")

    // on aditionne toutes les variables pour avoir la distance sur 28j pour comparer la semaine actuelle a l'ancienne
    Distance28J = Distance7J+Distance14J+Distance21J+Distance28J
    // affichage de la somme des distances sur 28 derniers jours 
    document.getElementById("somme-28J").textContent = Number(Distance28J).toFixed(2).replace(".", ",")
    document.getElementById("somme-28J").classList.remove("skeleton")

    return {Distance7J, Distance28J, nbSemaine}
}

async function CalculIndulgence() {
    // recup du type de coureur
    let typeCoureur = localStorage.getItem("typeCoureur") || "occasionnel" // si jamais il y a pas de type de coureur enregistré alors on met "occasionnel" par défaut
    
    // Initialisation coefficient
    const CoefFourchetteDebut = dicoFouchetteIndulgence[typeCoureur][0]
    const CoefFourchetteFin = dicoFouchetteIndulgence[typeCoureur][1]

    let IndulgenceDeCourseDebut = 0
    let IndulgenceDeCourseFin = 0

    // Calibration par semaine
    let {Distance7J, Distance28J, nbSemaine} = await RecupData()
    Distance28J = Number(Distance28J)/nbSemaine

    // affichage
    document.getElementById("km-par-semaine").textContent = Number(Distance28J).toFixed(2).replace(".", ",")
    document.getElementById("km-par-semaine").classList.remove("skeleton")

    // Analyse pour avoir la fouchette de distance conseillée (les coef sont diférent en fonction de la distance)
    if (Distance28J <= 10) {
        IndulgenceDeCourseDebut = Distance28J*CoefFourchetteDebut[0]
        IndulgenceDeCourseFin = Distance28J*CoefFourchetteFin[0]
    } else if (Distance28J <= 20) {
        IndulgenceDeCourseDebut = Distance28J*CoefFourchetteDebut[1]
        IndulgenceDeCourseFin = Distance28J*CoefFourchetteFin[1]
    } else if (Distance28J <= 40) {
        IndulgenceDeCourseDebut = Distance28J*CoefFourchetteDebut[2]
        IndulgenceDeCourseFin = Distance28J*CoefFourchetteFin[2]
    } else if (Distance28J <= 60) {
        IndulgenceDeCourseDebut = Distance28J*CoefFourchetteDebut[3]
        IndulgenceDeCourseFin = Distance28J*CoefFourchetteFin[3]
    } else {
        IndulgenceDeCourseDebut = Distance28J*CoefFourchetteDebut[4]
        IndulgenceDeCourseFin = Distance28J*CoefFourchetteFin[4]
    }

    let ResultIndulgenceCourse = Number(IndulgenceDeCourseDebut).toFixed(1).replace(".", ",") + " - " + Number(IndulgenceDeCourseFin).toFixed(1).replace(".", ",") + " km"

    // Affichage du résultat
    document.getElementById("reponse-algo-indulgence").textContent = ResultIndulgenceCourse
    document.getElementById("reponse-algo-indulgence").classList.remove("skeleton")

    return {Distance7J, Distance28J, IndulgenceDeCourseFin}
}

async function InterpretationJRM(Distance7J, Distance28J, IndulgenceDeCourseFin) {
    // Recup du champs JRM
    let InterpretationParagraphe = document.getElementById("reponse-coach-indulgence")

    // Déterminer le coach choisis du user
    let CoachUserDB = await db.JRM_Coach.toArray()
    let Interpretation = interpretationBienveillant // attribution du style de coach a utilisé
    if (CoachUserDB.length > 0) {  // si le user a enregistré qqch alors on met le style du coach qu'il a choisis
        let TableauStyleCoach = CoachUserDB.map(elementDB => elementDB.style) // recup du style
        // On check le style de coach que le user a choisi et on attribue le dico correspondant
        if (TableauStyleCoach[0] == "Bienveillant") {
            Interpretation = interpretationBienveillant
        } else if (TableauStyleCoach[0] == "Strict-Motivant") {
            Interpretation = interpretationStrictMotivant
        } else if (TableauStyleCoach[0] == "Copain") {
            Interpretation = interpretationCopain
        } else {
            Interpretation = interpretationMorduStats
        }
    }

    // quand il y a pas de données
    if (Distance28J > 0) {
        // en fonction du résultat des calculs, attribution d'une interpretation
        if (Distance28J <= Distance7J && Distance7J <= IndulgenceDeCourseFin) {
            InterpretationParagraphe.textContent = Interpretation["3"]
            document.getElementById("statut").textContent = "Volume kilométrique optimal"
            document.getElementById("indicateur").classList.add("optimale")

        } else if (Distance7J > IndulgenceDeCourseFin) {
            InterpretationParagraphe.textContent = Interpretation["4"]
            document.getElementById("statut").textContent = "Laisse du repos à tes jambes"
            document.getElementById("indicateur").classList.add("fatiguer")

        } else { // quand le user a couru moins que d'habitude
            InterpretationParagraphe.textContent = Interpretation["2"]
            document.getElementById("statut").textContent = "Tes jambes sont prêtes"
            document.getElementById("indicateur").classList.add("reposer")
        }
    } else {
        document.getElementById("statut").textContent = "Pas de statut"
        InterpretationParagraphe.textContent = Interpretation["1"]
    }

    document.querySelector("p.title.skeleton").classList.remove("skeleton")
    InterpretationParagraphe.classList.remove("skeleton")

}

async function Initialisation() {
    let {Distance7J, Distance28J, IndulgenceDeCourseFin} = await CalculIndulgence()
    InterpretationJRM(Distance7J, Distance28J, IndulgenceDeCourseFin)

    return
}

document.addEventListener("DOMContentLoaded", () => {
    const buttonAnalyse = document.getElementById("button-SPRINTIA-analyse")
    if (buttonAnalyse) {buttonAnalyse.addEventListener("click", () => {

            if (document.getElementById("statut").textContent != "Pas de statut") {
                // l'URL
                window.location.href = `../../discussion/discussion.html?question=Analyse mon indulgence de course en interprétant ce que 
SPRINTIA a analysé mais ne te contente pas de valider la distance cible calculée par SPRINTIA, explique moi comment diviser intelligemment ce volume. Suggère-moi
 un entraînement que je pourrais effectué aujourd'hui ou dans la semaine.?data=true` // on met data true pour que ensuite le code aille cherché les datas dans le localstorage

                const dicoTypeCoureur = {
                    "occasionnel": "Occasionnel·le",
                    "regulier": "Régulier·ère",
                    "confirme": "Confirmé·e",
                }
                let typeCoureur = dicoTypeCoureur[localStorage.getItem("typeCoureur")]
                if (typeCoureur == null) {typeCoureur = "Occasionnel·le"}


                const dataAlgorithmeEphemere = `Voici ce que SPRINTIA a interpreté :
Statut : "${document.getElementById("statut").textContent}"
Distance réel sur 7J : ${document.getElementById("reponse-algo-allure").textContent}
Distance hebdomadaire conseillée : ${document.getElementById("reponse-algo-indulgence").textContent}
Type de coureur·euse (séléctionné par l'utilisateur dans les paramètres) : ${typeCoureur}`
                // on y met dans le local storage pour pouvoir ensuite aller le chercher
                localStorage.setItem("dataAlgorithmeEphemere", dataAlgorithmeEphemere)
            } else {
                alert("Pas assez de données pour analyser votre indulgence de course ! Veuillez enregistrer un entraînement de course (avec une distance) sur les 28 derniers jours.")
            }

    })}
    const buttonCopy = document.getElementById("copy")
    if (buttonCopy) {buttonCopy.addEventListener("click", () => {copyPrompt()})}

    Initialisation()
})

// Pour recharger le graphique si c'est dans le BFCache
window.addEventListener("pageshow", (event) => {
    if (event.persisted) { // Si la page est dans le BFCache alors on relance le graphique
        Initialisation()
    }
})