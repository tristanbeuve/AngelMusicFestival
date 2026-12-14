/* ==========================================================
   ANGEL MUSIC – Fiches artistes
   Données de la programmation + affichage de la page artiste.html

   Pour ajouter un artiste : ajouter un objet dans ARTISTES.
   L'identifiant (id) est utilisé dans l'adresse : artiste.html?id=<id>
   ========================================================== */

const BILLETTERIE_URL = "https://edu-angel-music-festival.odoo.com/event/angel-music-festival-2027-1/register";

/* Champs facultatifs : genre, origine, titres, photo, ecoute, visuel (1 à 4). */
const ARTISTES = [
  {
    id: "dua-lipa",
    nom: "Dua Lipa",
    teteAffiche: true,
    jour: "Samedi",
    date: "24 juillet 2027",
    scene: "Grande Scène",
    heure: "21h00",
    genre: "Pop · Dance",
    origine: "Londres, Royaume-Uni",
    photo: { src: "assets/img/Dua-Lipa.jpg", alt: "Dua Lipa sur scène, micro à la main" },
    accroche: "La reine de la pop dance illumine la grande soirée du samedi.",
    bio: [
      "Née à Londres en 1995, Dua Lipa s'impose dès son premier album avec « New Rules », devenu un hymne pop mondial.",
      "Avec Future Nostalgia (2020), elle remet la disco au cœur de la pop, puis poursuit l'aventure avec Radical Optimism (2024).",
      "Pendant son concert sur la Grande Scène, toutes les autres scènes du festival font silence : tout le Puy du Corn danse avec elle.",
    ],
    titres: ["Levitating", "Don't Start Now", "New Rules", "Houdini"],
    ecoute: "https://www.deezer.com/search/Dua%20Lipa",
  },
  {
    id: "salome-rive",
    nom: "Salomé Rive",
    jour: "Samedi",
    date: "24 juillet 2027",
    scene: "Scène Découvertes",
    heure: "17h00",
    visuel: 3,
    photo: { src: "assets/img/artistes/salome-rive.jpg", alt: "Portrait de Salomé Rive" },
    accroche: "Une voix à découvrir sur la scène des talents émergents.",
    bio: [
      "Salomé Rive ouvre le bal de l'après-midi sur la Scène Découvertes, l'espace du festival dédié aux nouveaux talents.",
    ],
  },
  {
    id: "kassandre",
    nom: "Kassandre",
    jour: "Samedi",
    date: "24 juillet 2027",
    scene: "Grande Scène",
    heure: "19h00",
    visuel: 1,
    photo: { src: "assets/img/artistes/kassandre.jpg", alt: "Portrait de Kassandre" },
    accroche: "Elle lance la soirée sur la Grande Scène.",
    bio: [
      "Kassandre a l'honneur d'ouvrir la Grande Scène le samedi soir, juste avant la tête d'affiche du festival.",
    ],
  },
  {
    id: "pulse-unit",
    nom: "Pulse Unit",
    jour: "Samedi",
    date: "24 juillet 2027",
    scene: "Scène Électro",
    heure: "19h00",
    genre: "Électro",
    visuel: 4,
    photo: { src: "assets/img/artistes/pulse-unit.jpg", alt: "Portrait de Pulse Unit" },
    accroche: "Premier rendez-vous de la soirée sur la Scène Électro.",
    bio: [
      "Pulse Unit fait monter la température de la Scène Électro en début de soirée.",
    ],
  },
  {
    id: "les-indecis",
    nom: "Les Indécis",
    jour: "Samedi",
    date: "24 juillet 2027",
    scene: "Le Chapiteau",
    heure: "19h00",
    genre: "Acoustique",
    visuel: 2,
    photo: { src: "assets/img/artistes/les-indecis.jpg", alt: "Portrait de Les Indécis" },
    accroche: "Un set acoustique, au plus près du public, sous le Chapiteau.",
    bio: [
      "Les Indécis posent leurs instruments sous le Chapiteau pour un concert acoustique, la parenthèse intimiste du samedi.",
    ],
  },
  {
    id: "nova-kid",
    nom: "Nova Kid",
    jour: "Samedi",
    date: "24 juillet 2027",
    scene: "Scène Électro",
    heure: "23h00",
    genre: "Électro",
    visuel: 1,
    photo: { src: "assets/img/artistes/nova-kid.png", alt: "Portrait de Nova Kid" },
    accroche: "Le dernier set du samedi, pour danser jusque tard dans la nuit.",
    bio: [
      "Après le concert de la tête d'affiche, Nova Kid prend le relais sur la Scène Électro et referme la nuit du samedi.",
    ],
  },
  {
    id: "marlo-et-les-ondes",
    nom: "Marlo & les Ondes",
    jour: "Dimanche",
    date: "25 juillet 2027",
    scene: "Grande Scène",
    heure: "19h00",
    visuel: 3,
    photo: { src: "assets/img/artistes/marlo-et-les-ondes.jpg", alt: "Portrait de Marlo & les Ondes" },
    accroche: "Le grand concert du dimanche soir.",
    bio: [
      "Marlo & les Ondes montent sur la Grande Scène le dimanche soir, juste avant la clôture du festival.",
    ],
  },
];

/* ---------- Affichage de la fiche (page artiste.html) ---------- */
(function renderArtistPage() {
  const root = document.getElementById("artist-page");
  if (!root) return; // on n'est pas sur la page artiste

  const id = new URLSearchParams(window.location.search).get("id");
  const artiste = ARTISTES.find((a) => a.id === id);

  if (!artiste) {
    document.getElementById("artist-not-found").hidden = false;
    document.title = "Artiste introuvable – Angel Music";
    renderOthers(null);
    return;
  }

  // Titre de l'onglet et description
  document.title = `${artiste.nom} – Angel Music`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", `${artiste.nom} au festival Angel Music : ${artiste.jour} ${artiste.date}, ${artiste.scene}, ${artiste.heure}.`);

  const set = (sel, text) => { root.querySelector(sel).textContent = text; };

  // Visuel : photo si disponible, sinon visuel de remplacement de la charte
  const visual = root.querySelector(".artist-sheet__visual");
  if (artiste.photo) {
    const img = document.createElement("img");
    img.src = artiste.photo.src;
    img.alt = artiste.photo.alt;
    visual.appendChild(img);
  } else {
    visual.classList.add("artist-sheet__visual--placeholder", `artist__visual--${artiste.visuel || 1}`);
    visual.setAttribute("aria-hidden", "true");
  }

  set(".artist-sheet__tag", artiste.teteAffiche ? "Tête d'affiche" : artiste.jour);
  set(".artist-sheet__name", artiste.nom);
  const genre = [artiste.genre, artiste.origine].filter(Boolean).join(" · ");
  if (genre) set(".artist-sheet__genre", genre);
  else root.querySelector(".artist-sheet__genre").remove();
  set(".artist-sheet__lead", artiste.accroche);
  set('[data-field="jour"]', `${artiste.jour} ${artiste.date}`);
  set('[data-field="scene"]', artiste.scene);
  set('[data-field="heure"]', artiste.heure);

  const bio = root.querySelector(".artist-sheet__bio");
  artiste.bio.forEach((paragraphe) => {
    const p = document.createElement("p");
    p.textContent = paragraphe;
    bio.appendChild(p);
  });

  const titres = root.querySelector(".artist-sheet__tracks");
  if (artiste.titres && artiste.titres.length) {
    artiste.titres.forEach((titre) => {
      const li = document.createElement("li");
      li.textContent = titre;
      titres.appendChild(li);
    });
  } else {
    root.querySelector(".artist-sheet__subtitle").remove();
    titres.remove();
  }

  root.querySelector(".artist-sheet__book").href = BILLETTERIE_URL;
  const ecoute = root.querySelector(".artist-sheet__listen");
  if (artiste.ecoute) ecoute.href = artiste.ecoute;
  else ecoute.remove();

  root.hidden = false;
  renderOthers(artiste.id);
})();

/* ---------- « Les autres artistes » ---------- */
function renderOthers(currentId) {
  const grid = document.getElementById("other-artists");
  if (!grid) return;

  ARTISTES.filter((a) => a.id !== currentId).forEach((a) => {
    const article = document.createElement("article");
    article.className = "artist artist--link";

    const visual = document.createElement("div");
    visual.className = "artist__visual";
    if (a.photo) {
      visual.classList.add("artist__visual--photo");
      const img = document.createElement("img");
      img.src = a.photo.src;
      img.alt = "";
      img.loading = "lazy";
      visual.appendChild(img);
    } else {
      visual.classList.add(`artist__visual--${a.visuel || 1}`);
    }
    const tag = document.createElement("span");
    tag.textContent = a.jour;
    visual.appendChild(tag);

    const name = document.createElement("h3");
    name.className = "artist__name";
    const link = document.createElement("a");
    link.href = `artiste.html?id=${encodeURIComponent(a.id)}`;
    link.textContent = a.nom;
    name.appendChild(link);

    const meta = document.createElement("p");
    meta.className = "artist__meta";
    meta.textContent = `${a.scene} · ${a.heure}`;

    article.append(visual, name, meta);
    grid.appendChild(article);
  });
}
