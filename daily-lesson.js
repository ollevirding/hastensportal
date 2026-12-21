// Dagens lektion – en separat lektion per ämne.
// Exempel: "Matematik": {title:"Bråk", instructions:"Gör Träna i addition med bråk.", date:"2026-12-21"}
// title och date är frivilliga. date gäller svensk tid. Utan date visas lektionen tills den byts ut.
// null visar tommeddelandet.
window.PORTAL_DAILY_LESSONS = {
  "Matematik": null,
  "Svenska": null,
  "Engelska": {title:"Avatar – säsong 2, avsnitt 7: Zuko Alone", instructions:"Idag arbetar vi med avsnitt 7, Zuko Alone.\n\n1. Öppna avsnitt 7 i English Adventure.\n2. Träna avsnittets glosor och arbeta med uppdragen.", englishEpisode:7},
  "NO": null,
  "SO": null,
  "Schack": null
};

// Lärarstyrd lista, avsnittsnummer (1–20). Lägg till nya nummer när Anna vill låsa upp fler.
// Dagens lektion och listan uppdateras tillsammans när en ny Avatar-lektion planeras.
window.PORTAL_ENGLISH_UNLOCKED_EPISODES = [7];
window.portalEnglishEpisodeUnlocked = number => Number.isInteger(number) && number>=1 && number<=20 && Array.isArray(window.PORTAL_ENGLISH_UNLOCKED_EPISODES) && window.PORTAL_ENGLISH_UNLOCKED_EPISODES.includes(number);
