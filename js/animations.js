// Mode jour / nuit (mémorisé d'une page à l'autre)
const racine = document.documentElement;
const boutonTheme = document.createElement("button");
boutonTheme.type = "button";
boutonTheme.className = "bouton-theme";
function appliquerTheme(theme) {
  racine.dataset.theme = theme;
  boutonTheme.textContent = theme === "dark" ? "☀️" : "🌙";
  boutonTheme.setAttribute("aria-label", theme === "dark" ? "Activer le mode jour" : "Activer le mode nuit");
}
let themeMemorise = null;
try { themeMemorise = localStorage.getItem("theme"); } catch {}
appliquerTheme(themeMemorise || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
boutonTheme.addEventListener("click", () => {
  const theme = racine.dataset.theme === "dark" ? "light" : "dark";
  appliquerTheme(theme);
  try { localStorage.setItem("theme", theme); } catch {}
});
document.querySelector(".entete-contenu")?.appendChild(boutonTheme);

// Matières : explorateur interactif (page Projets)
const grilleMatieres = document.querySelector(".grille-4:has(.liste-competences)");
if (grilleMatieres) {
  const icones = ["💻", "🧠", "🛡️", "📡"];
  const choix = document.createElement("div");
  const panneau = document.createElement("div");
  choix.className = "choix-matieres";
  panneau.className = "panneau-matiere";
  panneau.setAttribute("aria-live", "polite");
  grilleMatieres.querySelectorAll(".carte-service").forEach((carte, i) => {
    const titre = carte.querySelector("h3").cloneNode(true);
    titre.querySelector(".numero-service")?.remove();
    const liste = carte.querySelector("ul");
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.innerHTML = `<span>${icones[i] || "📘"}</span>${titre.innerHTML}`;
    bouton.addEventListener("click", () => {
      choix.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === bouton));
      const h = document.createElement("h3");
      h.textContent = titre.textContent;
      panneau.replaceChildren(h, liste.cloneNode(true));
      panneau.animate([{ opacity: 0, translate: "30px 0" }, { opacity: 1, translate: "0 0" }], 350);
    });
    choix.appendChild(bouton);
  });
  grilleMatieres.replaceWith(choix, panneau);
  choix.firstElementChild.click();
}

// Passions : cartes qui se retournent (page Passions)
const iconesPassions = ["🎨", "✈️", "🖌️", "📚"];
document.querySelectorAll(".carte-service:has(> p)").forEach((carte, i) => {
  const titre = carte.querySelector("h3");
  titre.querySelector(".numero-service")?.remove();
  const recto = document.createElement("div");
  const verso = carte.querySelector("p");
  recto.className = "recto";
  recto.innerHTML = `<span class="grande-icone">${iconesPassions[i] || "⭐"}</span>`;
  recto.appendChild(titre);
  const interieur = document.createElement("div");
  interieur.className = "interieur";
  interieur.append(recto, verso);
  carte.replaceChildren(interieur);
  carte.classList.add("retournable");
  carte.tabIndex = 0;
  carte.addEventListener("click", () => carte.classList.toggle("retournee"));
  carte.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); carte.click(); }
  });
});

// Apparition des cartes au défilement
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.style.opacity = "";
      e.target.animate(
        [{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }],
        { duration: 600, easing: "ease-out" }
      );
      observateur.unobserve(e.target);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".carte, .carte-service, .table-responsive").forEach((el) => {
    el.style.opacity = "0";
    observateur.observe(el);
  });
}

// Lien actif indiqué aux lecteurs d'écran
document.querySelector("nav a.active")?.setAttribute("aria-current", "page");

// Zoom sur le diplôme au survol (clic sur écran tactile)
document.querySelectorAll(".cadre-diplome").forEach((cadre) => {
  const boite = document.createElement("div");
  boite.hidden = true;
  boite.className = "zoom";
  boite.appendChild(cadre.querySelector("img").cloneNode());
  document.body.appendChild(boite);
  const ouvrir = () => { boite.hidden = false; };
  const fermer = () => { boite.hidden = true; };
  cadre.tabIndex = 0;
  cadre.addEventListener("mouseenter", ouvrir);
  cadre.addEventListener("mouseleave", fermer);
  cadre.addEventListener("click", ouvrir);
  cadre.addEventListener("focus", ouvrir);
  cadre.addEventListener("blur", fermer);
});
