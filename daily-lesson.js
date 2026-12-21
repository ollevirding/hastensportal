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

// Lärarstyrd progression: högsta upplåsta avsnittet, inklusive alla tidigare avsnitt.
// Höj numret när klassen går vidare. Dagens lektion anger aktuellt avsnitt separat.
window.PORTAL_ENGLISH_UNLOCKED_THROUGH = 7;
window.portalEnglishEpisodeUnlocked = number => Number.isInteger(number) && number>=1 && number<=20 && Number.isInteger(window.PORTAL_ENGLISH_UNLOCKED_THROUGH) && number<=window.PORTAL_ENGLISH_UNLOCKED_THROUGH;
