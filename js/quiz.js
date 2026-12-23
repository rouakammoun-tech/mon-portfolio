const questionsQuiz = [
  {
    id: "q1",
    question: "1. [HTML] Quelle balise est la plus appropriée pour contenir la navigation principale d'un site web ?",
    options: [
      "<nav>",
      "<section>",
      "<aside>"
    ],
    bonneReponse: 0,
    explication: "La balise <nav> représente une section de navigation regroupant les liens principaux du site."
  },
  {
    id: "q2",
    question: "2. [HTML] Quel attribut d'une balise <img> est indispensable pour l'accessibilité et s'affiche si l'image est introuvable ?",
    options: [
      "title",
      "alt",
      "srcset"
    ],
    bonneReponse: 1,
    explication: "L'attribut alt fournit un texte alternatif décrivant l'image pour les lecteurs d'écran et en cas d'échec de chargement."
  },
  {
    id: "q3",
    question: "3. [HTML] Quel type d'input HTML permet à l'utilisateur de ne sélectionner qu'une seule option parmi plusieurs choix d'un même groupe ?",
    options: [
      "checkbox",
      "radio",
      "text"
    ],
    bonneReponse: 1,
    explication: "Les boutons radio partageant le même attribut name forment un groupe à choix unique (contrairement aux checkbox à choix multiples)."
  },
  {
    id: "q4",
    question: "4. [CSS] Quelle propriété permet de faire en sorte que padding et border soient inclus dans la largeur (width) et la hauteur (height) d'un élément ?",
    options: [
      "box-sizing: border-box;",
      "display: block;",
      "overflow: hidden;"
    ],
    bonneReponse: 0,
    explication: "Avec box-sizing: border-box, la largeur totale calculée n'est pas augmentée par les marges intérieures (padding) et bordures."
  },
  {
    id: "q5",
    question: "5. [CSS] Quel sélecteur cible uniquement l'élément portant l'identifiant unique « resultat » ?",
    options: [
      ".resultat",
      "#resultat",
      "resultat"
    ],
    bonneReponse: 1,
    explication: "Le dièse (#) sélectionne un élément par son attribut id, tandis que le point (.) cible une classe CSS."
  },
  {
    id: "q6",
    question: "6. [CSS] Quelle propriété permet de créer une disposition en grille à plusieurs colonnes et lignes ?",
    options: [
      "display: grid;",
      "float: center;",
      "position: static;"
    ],
    bonneReponse: 0,
    explication: "display: grid active CSS Grid Layout (souvent combiné avec grid-template-columns et gap)."
  },
  {
    id: "q7",
    question: "7. [CSS] Comment déclare-t-on une variable CSS personnalisée appelée --fond-creme dans :root ?",
    options: [
      "$fond-creme: #faf8f5;",
      "--fond-creme: #faf8f5;",
      "var(fond-creme): #faf8f5;"
    ],
    bonneReponse: 1,
    explication: "Les variables CSS (custom properties) s'écrivent avec un double tiret (--nom) et se lisent ensuite avec var(--nom)."
  },
  {
    id: "q8",
    question: "8. [JavaScript] Quelle méthode du DOM permet de récupérer le premier élément correspondant à un sélecteur CSS ?",
    options: [
      "document.querySelector()",
      "document.getElementByClass()",
      "document.findElement()"
    ],
    bonneReponse: 0,
    explication: "document.querySelector() accepte n'importe quel sélecteur CSS valide et retourne le premier élément trouvé."
  },
  {
    id: "q9",
    question: "9. [JavaScript] Quelle méthode sur un événement de soumission de formulaire (submit) empêche le rechargement automatique de la page ?",
    options: [
      "event.stopPropagation()",
      "event.preventDefault()",
      "event.resetForm()"
    ],
    bonneReponse: 1,
    explication: "event.preventDefault() annule le comportement par défaut du navigateur, comme l'envoi classique d'un formulaire qui recharge la page."
  },
  {
    id: "q10",
    question: "10. [JavaScript] Quelle méthode attache une fonction à déclencher lorsqu'un utilisateur clique sur un bouton ?",
    options: [
      "bouton.addEventListener('click', maFonction)",
      "bouton.onClickEvent(maFonction)",
      "bouton.listen('click', maFonction)"
    ],
    bonneReponse: 0,
    explication: "addEventListener('click', callback) est la méthode standard pour écouter un événement clic en JavaScript."
  }
];

const conteneurQuestions = document.getElementById("conteneur-questions");
const formulaireQuiz = document.getElementById("formulaire-quiz");
const resultatQuiz = document.getElementById("resultat-quiz");
const btnReinitialiser = document.getElementById("btn-reinitialiser");

function afficherQuestions() {
  conteneurQuestions.innerHTML = "";

  questionsQuiz.forEach((item) => {
    const bloc = document.createElement("article");
    bloc.className = "carte question-carte";

    const titre = document.createElement("h3");
    titre.textContent = item.question;
    bloc.appendChild(titre);

    const listeOptions = document.createElement("div");
    listeOptions.className = "options-quiz";

    item.options.forEach((texteOption, index) => {
      const label = document.createElement("label");
      label.className = "option-label";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = item.id;
      radio.value = String(index);

      const span = document.createElement("span");
      span.textContent = texteOption;

      label.appendChild(radio);
      label.appendChild(span);
      listeOptions.appendChild(label);
    });

    const feedback = document.createElement("p");
    feedback.className = "feedback-question";
    feedback.id = `feedback-${item.id}`;

    bloc.appendChild(listeOptions);
    bloc.appendChild(feedback);
    conteneurQuestions.appendChild(bloc);
  });
}

formulaireQuiz.addEventListener("submit", (event) => {
  event.preventDefault();

  let score = 0;
  let toutesRepondues = true;

  questionsQuiz.forEach((item) => {
    const selection = document.querySelector(`input[name="${item.id}"]:checked`);
    const feedback = document.getElementById(`feedback-${item.id}`);

    if (!selection) {
      toutesRepondues = false;
      feedback.textContent = "Merci de sélectionner une réponse pour cette question.";
      feedback.className = "feedback-question feedback-avertissement";
      return;
    }

    const choixUtilisateur = Number(selection.value);
    if (choixUtilisateur === item.bonneReponse) {
      score += 1;
      feedback.textContent = `Bonne réponse ! ${item.explication}`;
      feedback.className = "feedback-question feedback-juste";
    } else {
      const bonneTexte = item.options[item.bonneReponse];
      feedback.textContent = `Réponse attendue : « ${bonneTexte} ». ${item.explication}`;
      feedback.className = "feedback-question feedback-faux";
    }
  });

  if (!toutesRepondues) {
    resultatQuiz.innerHTML = `<p class="message-score">Veuillez répondre aux 10 questions avant de valider.</p>`;
    return;
  }

  let appreciation = "Bon travail !";
  if (score === questionsQuiz.length) {
    appreciation = "Excellent, 10/10 ! Tu maîtrises parfaitement les bases HTML, CSS et JavaScript.";
  } else if (score >= 7) {
    appreciation = "Très bon niveau sur les fondamentaux du développement web !";
  } else if (score >= 5) {
    appreciation = "Score correct, tu peux relire les explications pour consolider tes acquis.";
  } else {
    appreciation = "Continue de t'entraîner sur HTML, CSS et JS, puis réessaie !";
  }

  resultatQuiz.innerHTML = `
    <p class="message-score"><strong>Score : ${score} / ${questionsQuiz.length}</strong> — ${appreciation}</p>
  `;
});

btnReinitialiser.addEventListener("click", () => {
  formulaireQuiz.reset();
  resultatQuiz.innerHTML = "";
  document.querySelectorAll(".feedback-question").forEach((el) => {
    el.textContent = "";
    el.className = "feedback-question";
  });
});

afficherQuestions();