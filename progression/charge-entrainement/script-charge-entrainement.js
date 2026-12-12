const statutAvailable = ["Désentraînement", "Maintien", "Productif", "Surentraînement", "Pas de statut"]
const dicoAnalyse = {
    "Bienveillant": {
        "Désentraînement": "Ta condition physique semble décliner ! Essaie d'augmenter l'intensité de tes entraînements pour basculer en statut productif et améliorer tes performances.",
        "Maintien": "Ta forme est stable ! Tu maintiens ton niveau actuel. Si tu veux franchir une étape, tu as juste à augmenter une peu ta charge d'entraînement pour atteindre la cible des 7 derniers jours.",
        "Productif": "Tu es en train de progresser, bravo ! Tes entraînements portent leurs fruits, garde cette régularité et cette discipline pour continuer de booster tes performances.",
        "Surentraînement": "Ta charge d'entraînement est significativement plus élevée que d'habitude, ton corps a du mal à suivre, il a besoin de quelques jours de repos pour récupérer."
    },
    "Strict-Motivant": {
        "Désentraînement": "Ta condition physique est en train de diminuer ! Si tu souhaites améliorer tes performances, il est plus que temps d'augmenter l'intensité de tes futurs entraînements.",
        "Maintien": "Tu es en train de stagner ! C'est suffisant pour ne pas régresser, mais si tu veux de vrais résultats essaye d'atteindre la cible des 7 derniers jours pour passer en statut productif.",
        "Productif": "Tu progresses, félicitations ! Tes entraînements portent leurs fruits, continue à mettre autant d'intensité qu'actuellement lors de tes futurs entraînements.",
        "Surentraînement": "Tu risques la blessure et blessure égale perte de niveau donc arrête de jouer avec le feu et repose-toi pendant quelques jours."
    },
    "Copain": {
        "Désentraînement": "Je suis désolé·e mais là tu abuses, tu devrais augmenter l'intensité de tes entraînements sinon tous tes efforts passés vont disparaître en quelques semaines.",
        "Maintien": "Tranquille tu maintiens ton niveau actuel, c'est une bonne chose ! Pour passer en statut productif il te suffit d'augmenter un tout petit peu ta charge d'entraînement des 7 derniers jours.",
        "Productif": "Bravo, tu progresses ! Tous tes efforts sont en train de payer, continue de t'entraîner de cette façon, ça semble être positif pour ta progression.",
        "Surentraînement": "Tu t'entraînes plus que d'habitude, ton corps semble galérer à se régénérer. Petit conseil, fais une pause de quelques jours."
    },
    "Mordu-de-stats": {
        "Désentraînement": "Ta charge des 7 derniers jours est descendue sous les 80% de ta charge chronique, tu es en désentraînement. Dès que tu peux, remets plus d'intensité dans tes entraînements !",
        "Maintien": "Le ratio de ta charge aiguë sur ta charge chronique est compris entre 0.8 et 0.95, donc tu maintiens ton niveau. Pour faire passer ton ratio au-dessus de 0.95, vise la cible (7J) !",
        "Productif": "Ta charge des 7 derniers jours est pile dans la cible !! Tu es en train de booster tes performances tout en évitant le risque de blessure, c'est parfait ! ",
        "Surentraînement": "ATTENTION !! Tu dépasses de plus de 35% ta charge chronique. Tes données indiquent que ton corps est fatigué et qu'il a besoin de repos."
    }
}

// variable globale
const dateActuelle = new Date()
let dateMoins7j = createObjetDate(7)
let dateMoins14j = createObjetDate(14)
let dateMoins21j = createObjetDate(21)
let dateMoins28j = createObjetDate(28)

async function sommeCharge7j() {
    // recup des datas des 7 derniers jours
    const historique = await db.entrainement
        .where("date")
        .aboveOrEqual(dateMoins7j)
        .toArray();

    const tableauCharge7j = historique.map(elt => elt.charge_entrainement); // création d'un tableau avec uniquement les charges des entrainements

    let chargeTotale7j = 0;
    for (const chargeLap of tableauCharge7j) {chargeTotale7j += chargeLap}; // somme de toutes les charges

    return Math.floor(chargeTotale7j);
};
async function periodeSommeCharge14j() {
    // recup des datas des 7 derniers jours
    const historique = await db.entrainement
        .where("date")
        .between(dateMoins14j, dateMoins7j, true, false) // false pour ne pas prendre la borne
        .toArray();

    const tableauCharge14j = historique.map(elt => elt.charge_entrainement); // création d'un tableau avec uniquement les charges des entrainements

    let chargeTotale14j = 0;
    for (const chargeLap of tableauCharge14j) {chargeTotale14j += chargeLap}; // somme de toutes les charges

    return Math.floor(chargeTotale14j);
};
async function periodeSommeCharge21j() {
    // recup des datas des 7 derniers jours
    const historique = await db.entrainement
        .where("date")
        .between(dateMoins21j, dateMoins14j, true, false) // false pour ne pas prendre la borne
        .toArray();

    const tableauCharge21j = historique.map(elt => elt.charge_entrainement); // création d'un tableau avec uniquement les charges des entrainements

    let chargeTotale21j = 0;
    for (const chargeLap of tableauCharge21j) {chargeTotale21j += chargeLap}; // somme de toutes les charges

    return Math.floor(chargeTotale21j);
};
async function periodeSommeCharge28j() {
    // recup des datas des 7 derniers jours
    const historique = await db.entrainement
        .where("date")
        .between(dateMoins28j, dateMoins21j, true, false) // false pour ne pas prendre la borne
        .toArray();

    const tableauCharge21j = historique.map(elt => elt.charge_entrainement); // création d'un tableau avec uniquement les charges des entrainements

    let chargeTotale21j = 0;
    for (const chargeLap of tableauCharge21j) {chargeTotale21j += chargeLap}; // somme de toutes les charges

    return Math.floor(chargeTotale21j);
};
async function sommeCharge28j() {
    // recup des datas des 7 derniers jours
    const historique = await db.entrainement
        .where("date")
        .aboveOrEqual(dateMoins28j)
        .toArray();

    const tableauCharge28j = historique.map(elt => elt.charge_entrainement); // création d'un tableau avec uniquement les charges des entrainements

    let chargeTotale28j = 0;
    for (const chargeLap of tableauCharge28j) {chargeTotale28j += chargeLap}; // somme de toutes les charges

    return [Math.floor(chargeTotale28j), tableauCharge28j.length];
};
async function algorithmeLissageWeek() {
    const requeteFirstWorkout = await db.entrainement
        .orderBy("date")
        .limit(1) // pour récupérer qu'un entrainement et vu qu'on le classe par ordre de date ça sera le premier entraî. du user
        .toArray();
    // on extraie le premier entrainement du tableau
    const firstWorkout = requeteFirstWorkout[0] || undefined;

    let jourEcouler = 28; // init avant le if

    if (firstWorkout != undefined) {
        let dateFirstWorkout = firstWorkout.date; // on a la date exemple "2026-02-18"
        let dateFirstObject = new Date(dateFirstWorkout); // on crée un object date avec la date du premier entrainement pour pouvoir faire la différence ensuite
    
        // calcul de la différence en milliseconde
        const differenceMillisecondes = dateActuelle - dateFirstObject;
        // conversion en jours
        jourEcouler = Math.floor(differenceMillisecondes/(1000*60*60*24)); // dans 1 secondes il y a 1000 ms, dans 1min il y a 60sec, dans 1heure il y a 60m et dans une journée il y a 24h
        // ---- algorithme de lissage ----
        // si le user a moins de 28 jours de datas sur SPRINTIA alors au lieu de diviser par 4 la charge chronique on divise par le nombre de semaine ou le user a de la datas
        // exemple : le premier entrainement du user est il y a 21 jours, 21j = 3 semaines donc charge_chronique/3 ou lieu de charge_chronique/4 ce qui permet d'avoir une bonne fiabilité si le user a tres peu de data dans SPRINTIA
    };

    let nbSemaine = Math.ceil(jourEcouler/7);
    if (nbSemaine<1) { // petite sécurité pour que le nombre de semaine ne soit pas inférieur à 1 semaine
        nbSemaine = 1;
    };
    if (nbSemaine>4) { // petite sécurité pour que le nombre de semaine ne soit pas supérieur à 4 semaine (=28j)
        nbSemaine = 4;
    };

    return nbSemaine;
};
function cible(chargeTotale28j, nombreWeekLissage) { // la cible permet de guider l'utilisateur pour qu'il soit en statut productif
    let cibleMin = 0.95*(chargeTotale28j/nombreWeekLissage);
    let cibleMax = 1.35*(chargeTotale28j/nombreWeekLissage);

    return [cibleMin, cibleMax];
}
function ratio(chargeTotale7j, chargeTotale28j, nombreWeekLissage) {
    return chargeTotale7j/(chargeTotale28j/nombreWeekLissage) // nombreWeekLissage c'est le nombre de semaine
};

function statut(ratioChargeUser, nbEntrainement28j) {
    let statutUser = undefined;

    // si il y a moins de 3 entrainements on ne détermine pas de statut
    if (nbEntrainement28j < 3) {return statutAvailable[4]}

    if (ratioChargeUser <= 0.8) {
        statutUser = statutAvailable[0]; // désentrainement
    } else if (ratioChargeUser <= 0.95) {
        statutUser = statutAvailable[1]; // maintien
    } else if (ratioChargeUser <= 1.35) {
        statutUser = statutAvailable[2]; // productif
    } else if (ratioChargeUser >= 1.35) {
        statutUser = statutAvailable[3]; // surentrainement
    } else {
        statutUser = statutAvailable[4]
    }

    return statutUser;
};
async function interpretation(statutUser) {
    // initialisation si il n'y a pas de données
    let analyse = `Je n'ai <strong>pas assez de données</strong> pour analyser ta charge d'entraînement. Tu as juste besoin d'ajouter au moins 
                    <strong>3 entraînements sur les 28 derniers jours</strong>. J'attends avec impatience tes premiers entraînements.`;
    
    // pour la partie gestion de la personnalité du coach de l'utilisateur
    let coachUserDB = await db.JRM_Coach.get(1); // si ya pas de data ça renvoie undefined
    let styleCoachUser = "Bienveillant"; // on init sur Bienveillant si le user a laisser le choix de base
    if (coachUserDB != undefined) {
        styleCoachUser = coachUserDB.style; // attribution du coach choisi par le user à la variable nommé "styleCoachUser"
    };

    if (statutUser != statutAvailable[4]) {analyse = dicoAnalyse[styleCoachUser][statutUser]};
 
    return [analyse]; // on return aussi le nom/avatar du coach pour l'afficher ensuite
};

// c'est la fonction qui permet de récupérer toutes les datas nécéssaire pour l'affichage, c'est elle qui lance toutes les fonctions
async function manageCalcul(graphique) {
    // partie nombre/chiffre
    const chargeTotale7j = await sommeCharge7j();
    const periodeChargeTotale14j = await periodeSommeCharge14j();
    const periodeChargeTotale21j = await periodeSommeCharge21j();
    const periodeChargeTotale28j = await periodeSommeCharge28j();
    const [chargeTotale28j, nbEntrainement28j] = await sommeCharge28j();

    // partie pour les calculs grace aux résults des charges des différentes semaines
    const nombreWeekLissage = await algorithmeLissageWeek(); // algo de lissage pour améliorer la progression de l'algo quand le user a peu de données
    const [cibleUserMin, cibleUserMax] = cible(chargeTotale28j, nombreWeekLissage);
    const ratioChargeUser = ratio(chargeTotale7j, chargeTotale28j, nombreWeekLissage);

    // partie francais avec le statut et l'interpretation
    const statutUser = statut(ratioChargeUser, nbEntrainement28j);
    const [analyse] = await interpretation(statutUser);

    if (graphique == true) {
        // on balance les valeurs dans le graphique
        genererGraphiqueLine(["S-4", "S-3", "S-2", "S-1"], [periodeChargeTotale28j, periodeChargeTotale21j, periodeChargeTotale14j, chargeTotale7j])
    }
    
    return [chargeTotale7j, statutUser, analyse, cibleUserMin, cibleUserMax, chargeTotale28j];
};


async function displayOnScreenCE() {
    // recup de toutes les données
    const [chargeTotale7j, statutUser, analyse, cibleUserMin, cibleUserMax, chargeTotale28j] = await manageCalcul(true); // true pour dire que ça lance la fonction pour le graphique

    // on commence par select la bonne zone dans la jauge pour la statut
    let idHtmlStatut = {
        "Désentraînement": "desentrainement",
        "Maintien": "maintien",
        "Productif": "productif",
        "Surentraînement": "surentrainement",
    }
    
    // on enleve le skeleton
    const trancheJauge = document.querySelectorAll(".part-jauge")

    for (const tranche of trancheJauge) {
        tranche.classList.remove("skeleton")
    }
    if (statutUser != "Pas de statut") {
        document.getElementById(idHtmlStatut[statutUser]).classList.add("selected");
        // on affiche la valeur de la CE des 7 derniers jours dans l'enfant de la jauge
        document.getElementById(idHtmlStatut[statutUser]).querySelector(".score").textContent = chargeTotale7j;
        document.getElementById(idHtmlStatut[statutUser]).querySelector(".unit").textContent = "CE";

    } else {
        for (const tranche of trancheJauge) {
            tranche.classList.add("disabled")
        }

        // on cache la cible car ya pas de statut
        document.getElementById("block-data-cible").style.display = "none"
    }

    // affichage du statut et de l'analyse
    document.getElementById("statut").textContent = statutUser;
    document.getElementById("statut").classList.remove("skeleton");
    document.getElementById("interpretation").innerHTML = analyse;
    document.getElementById("interpretation").classList.remove("skeleton");

    // on affiche la cible
    document.getElementById("cible").textContent = Math.floor(cibleUserMin) + " - " + Math.floor(cibleUserMax)
    document.getElementById("cible").classList.remove("skeleton")

    // on affiche la charge des 7j dans un bloc différent qu'il n'y a pas de statut
    document.getElementById("charge-7j").textContent = Math.floor(chargeTotale7j)
    document.getElementById("charge-7j").classList.remove("skeleton")

    // on affiche la charge des 28j
    document.getElementById("charge-28j").textContent = Math.floor(chargeTotale28j)
    document.getElementById("charge-28j").classList.remove("skeleton")
};


document.addEventListener("DOMContentLoaded", () => {
    // si on est dans la page de charge d'entrainement (et donc pas dans la page de progression) on ajoute les addEvenLister
    if (window.location.pathname == "/progression/charge-entrainement/charge-entrainement.html") {
        const buttonAnalyse = document.getElementById("button-SPRINTIA-analyse")
        if (buttonAnalyse) {
            buttonAnalyse.addEventListener("click", () => {
                if (document.getElementById("statut").textContent != "Pas de statut") {
                    // l'URL
                    window.location.href = `../../discussion/discussion.html?question=Analyse ma charge d'entraînement en interprétant ce que 
SPRINTIA a analysé mais en apportant une plus-value qu'un algorithme ne peut pas comprendre. De plus, tu vas me suggérer un conseil 
actionnable pour mon prochain entraînement et propose-moi un type d'entraînement à privilégier (en précisant le RPE cible (de 1 à 10) cohérent 
avec l'état de ma charge d'entraînement).?data=true` // on met data true pour que ensuite le code aille cherché les datas dans le localstorage

                    const dataAlgorithmeEphemere = `Voici ce que SPRINTIA a interpreté : 
Statut : ${document.getElementById("statut").textContent}
Charge aiguë (7J) : ${Number(document.querySelector("div.part-jauge.selected span.score").textContent)} CE (=charge entraînement)
Charge chronique (28J) : ${Number(document.getElementById("charge-28j").textContent)} CE
Cible pour être productif : ${document.getElementById("cible").textContent} CE`
                    // on y met dans le local storage pour pouvoir ensuite aller le chercher
                    localStorage.setItem("dataAlgorithmeEphemere", dataAlgorithmeEphemere)
                } else {
                    alert("Pas assez de données pour analyser votre charge d'entraînement ! Veuillez enregistrer au moins 3 entraînements sur les 28 derniers jours.")
                }
            })}

        const buttonCopy = document.getElementById("copy")
        if (buttonCopy) {buttonCopy.addEventListener("click", () => {copyPrompt()})}

        displayOnScreenCE()
    }
})
// Pour recharger le graphique si c'est dans le BFCache
window.addEventListener("pageshow", (event) => {
    // si on est dans la page de charge d'entrainement (et donc pas dans la page de progression) on ajoute les addEvenLister
    if (event.persisted && window.location.pathname == "/progression/charge-entrainement/charge-entrainement.html") { // Si la page est dans le BFCache alors on relance le graphique
        displayOnScreenCE()
    }
})