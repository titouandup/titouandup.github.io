//Tableau liste des projets
const projets = [
  {
    titre: "Dashboard Homelab",
    desc: "Page web publique qui supervise mon serveur maison : état des services, CPU / RAM / disque et, maintenant, température et humidité d'une pièce. Historique sur 24 h en SQLite, graphiques Chart.js, rafraîchissement automatique.",
    techs: ["PHP", "JavaScript", "Docker", "API REST (Proxmox, Home Assistant)", "SQLite", "Chart.js"],
    image: "img/dashboard-homelab.jpg",
    alt: "Dashboard du homelab : usage CPU, RAM et disque, avec graphique sur les dernières 24 h",
    lien: "https://github.com/titouandup/dashboard-homelab"
  },
  {
    titre: "Homelab Proxmox",
    desc: "Serveur auto-hébergé sous Proxmox : streaming, photos, mots de passe, DNS filtrant et domotique, accessible à distance de façon sécurisée.",
    techs: ["Proxmox", "Linux", "Docker", "Tailscale", "Reverse proxy"],
    image: "img/homelab-proxmox.jpg",
    alt: "Interface Proxmox : conteneurs Jellyfin, AdGuard, Docker, Immich et VM Home Assistant",
    lien: "https://github.com/titouandup/homelab"
  },
  {
    titre: "Domotique",
    desc: "Ma domotique perso sous Home Assistant (VM sur mon serveur Proxmox). Un ESP32-S3 sous ESPHome sert de proxy Bluetooth et remonte un thermomètre SwitchBot et des LED Govee. Tout en local, matériel à petit budget.",
    techs: ["Home Assistant", "ESPHome", "ESP32-S3", "Bluetooth LE", "YAML", "Proxmox"],
    image: "img/domotique.jpg",
    alt: "Tableau de bord Home Assistant : température et humidité du salon, LED Govee et pièces de l'appartement",
    lien: "https://github.com/titouandup/domotique"
  },
  {
    titre: "Station météo embarquée (3W)",
    desc: "Station météo complète sur STM32 : capteurs, position GPS (trames NMEA en UART), horodatage RTC, enregistrement sur carte SD, modes de fonctionnement gérés par boutons et LED.",
    techs: ["STM32", "C", "UART", "GPS", "Carte SD", "RTC"],
    image: "img/station-meteo.jpg",
    alt: "Composants de la station météo : carte STM32, capteurs, GPS, lecteur SD, LED et boutons",
    lien: "https://github.com/titouandup/StationMeteoSTM32"
  },
  {
    titre: "Jeu de la vie (POO)",
    desc: "Jeu de la vie de Conway en C++17, en binôme, avec une règle polymorphe (patron Strategy) et deux affichages interchangeables : console (un fichier par itération) et graphique animé SFML. Mémoire gérée par RAII, entrées validées.",
    techs: ["C++17", "SFML", "POO", "Patron Strategy", "RAII", "Makefile"],
    image: "img/jeu-de-la-vie.gif",
    alt: "Animation du jeu de la vie de Conway",
    lien: "https://github.com/titouandup/jeu-de-la-vie"
  }
];

const competences = [
  { categorie: "Langages", items: ["C", "C++", "JavaScript", "PHP", "HTML/CSS", "Bash"] },
  { categorie: "Embarqué", items: ["STM32", "ESP32", "UART", "arm-none-eabi-gcc", "IoT / domotique", "Home Assistant"] },
  { categorie: "Système", items: ["Linux", "Proxmox", "Docker", "Git", "Cron"] },
  { categorie: "Web & données", items: ["API REST", "JSON", "SQLite", "Chart.js"] }
];

const formations = [
  { titre: "Terminal Introduction to Docker", organisme: "Coddy", statut: "obtenue (déc. 2026)", image: "img/certif-docker.jpg", alt: "Certificat Coddy Terminal Introduction to Docker" },
  { titre: "Pandas", organisme: "Kaggle", statut: "obtenue (déc. 2026)", image: "img/certif-panda.png", alt: "Certificat Kaggle Pandas" },
  { titre: "Kubernetes", organisme: "Coddy", statut: "en cours" },
  { titre: "SQL", organisme: "Kaggle", statut: "en cours" }
];


function badges(techs) {
  return techs.map((t) => `<span class="badge">${t}</span>`).join("");
}

function carteProjet(p) {
  return `
    <article class="carte${p.image ? " avec-image" : ""}">
      <div class="carte-contenu">
        <h3>${p.titre}</h3>
        <p>${p.desc}</p>
        <div class="techs">${badges(p.techs)}</div>
        <a href="${p.lien}" target="_blank" rel="noopener noreferrer">Voir le code →</a>
      </div>
      ${p.image ? `<img src="${p.image}" alt="${p.alt || p.titre}" loading="lazy">` : ""}
    </article>`;
}

function carteCompetence(c) {
  return `
    <article class="carte">
      <div class="carte-contenu">
        <h3>${c.categorie}</h3>
        <div class="techs">${badges(c.items)}</div>
      </div>
    </article>`;
}

function carteFormation(f) {
  return `
    <article class="carte${f.image ? " avec-image" : ""}">
      <div class="carte-contenu">
        <h3>${f.titre}</h3>
        <p>${f.organisme}</p>
        <div class="techs">${badges([f.statut])}</div>
      </div>
      ${f.image ? `<img src="${f.image}" alt="${f.alt || f.titre}" loading="lazy">` : ""}
    </article>`;
}
 
document.getElementById("liste-projets").innerHTML = projets.map(carteProjet).join("");
document.getElementById("liste-competences").innerHTML = competences.map(carteCompetence).join("");
document.getElementById("liste-formations").innerHTML = formations.map(carteFormation).join("");
 