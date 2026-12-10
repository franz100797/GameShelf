// Express importieren
// Express hilft uns dabei, einen Webserver und API-Routen zu erstellen
const express = require("express");

// Unser games-Array aus der Datei games.js importieren
const games = require("./games");

// Eine Express-Anwendung erstellen
const app = express();

// Middleware: Eingehende JSON-Daten aus Requests auslesen
// Dadurch können wir später über req.body auf die übermittelten Daten zugreifen
app.use(express.json());

// ==================================================
// GET – Startseite
// ==================================================

// GET-Route für die Startseite
// Sie ist unter http://localhost:3000/ erreichbar
app.get("/", (req, res) => {
  res.json({
    message: "Willkommen bei GameShelf!",
    status: "online",
  });
});

// ==================================================
// GET – Alle Spiele abrufen
// ==================================================

// GET-Route, um alle Spiele aus unserem Array abzurufen
app.get("/games", (req, res) => {
  res.json(games);
});

// ==================================================
// GET – Einzelnes Spiel abrufen
// ==================================================

// :id ist ein dynamischer URL-Parameter
// Beispiel: /games/2
app.get("/games/:id", (req, res) => {
  // Die ID aus der URL auslesen
  // req.params.id liefert zunächst einen String
  // Number() wandelt diesen in eine Zahl um
  const gameId = Number(req.params.id);

  // Prüfen, ob die übergebene ID eine gültige Zahl ist
  // Number.isNaN() gibt true zurück, wenn der Wert NaN ist
  if (Number.isNaN(gameId)) {
    return res.status(400).json({
      message: "Ungültige Game-ID!",
    });
  }

  // Das gesuchte Spiel im games-Array finden
  const game = games.find((currentGame, index) => {
    // Unsere Game-IDs beginnen bei 1
    // Array-Indizes dagegen bei 0
    // Deshalb ziehen wir von der Game-ID 1 ab
    return index === gameId - 1;
  });

  // Prüfen, ob ein Spiel gefunden wurde
  // Wenn find() nichts findet, ist game undefined
  if (!game) {
    return res.status(404).json({
      message: "Spiel nicht gefunden!",
    });
  }

  console.log(game);

  res.json(game);
});

// ==================================================
// POST – Neues Spiel hinzufügen
// ==================================================

// POST-Route, um ein neues Spiel anzulegen
// Die neuen Spieldaten werden im Request-Body übermittelt
app.post("/games", (req, res) => {
  // Die übermittelten JSON-Daten aus dem Request-Body übernehmen
  const newGame = req.body;

  // ------------------------------
  // Titel validieren
  // ------------------------------

  // Prüfen, ob ein Titel vorhanden ist und nicht nur aus Leerzeichen besteht
  // trim() entfernt Leerzeichen am Anfang und Ende des Strings
  if (!newGame.title || !newGame.title.trim()) {
    return res.status(400).json({
      message: "Der Titel darf nicht leer sein!",
    });
  }

  // Den Titel bereinigen und die bereinigte Version speichern
  newGame.title = newGame.title.trim();

  // ------------------------------
  // Genre validieren
  // ------------------------------

  // Prüfen, ob ein Genre vorhanden ist und nicht nur aus Leerzeichen besteht
  if (!newGame.genre || !newGame.genre.trim()) {
    return res.status(400).json({
      message: "Das Genre darf nicht leer sein!",
    });
  }

  // Das Genre bereinigen
  newGame.genre = newGame.genre.trim();

  // ------------------------------
  // Alter validieren
  // ------------------------------

  // Prüfen, ob age eine endliche Zahl größer als 0 ist
  // Number.isFinite() lehnt unter anderem Strings, NaN und Infinity ab
  if (!Number.isFinite(newGame.age) || newGame.age <= 0) {
    return res.status(400).json({
      message: "Das Alter muss eine positive Zahl sein!",
    });
  }

  // Das neue Spiel ans Ende des games-Arrays anhängen
  games.push(newGame);

  // Das aktualisierte Array in der Konsole ausgeben
  console.log(games);

  // Status 201 bedeutet: Eine neue Ressource wurde erstellt
  // Die Erfolgsnachricht und das neue Spiel zurückgeben
  res.status(201).json({
    message: "Spiel erfolgreich hinzugefügt!",
    game: newGame,
  });
});

// ==================================================
// PUT – Spiel vollständig aktualisieren
// ==================================================

// PUT-Route, um ein vorhandenes Spiel vollständig zu ersetzen
// Die ID des zu aktualisierenden Spiels steht in der URL
app.put("/games/:id", (req, res) => {
  // Game-ID aus der URL auslesen und in eine Zahl umwandeln
  const gameId = Number(req.params.id);

  // Prüfen, ob die Game-ID eine gültige Zahl ist
  if (Number.isNaN(gameId)) {
    return res.status(400).json({
      message: "Ungültige Game-ID!",
    });
  }

  // Das bisherige Spiel im Array suchen
  const game = games.find((currentGame, index) => {
    return index === gameId - 1;
  });

  // Prüfen, ob das Spiel überhaupt existiert
  if (!game) {
    return res.status(404).json({
      message: "Spiel nicht gefunden!",
    });
  }

  // Die neuen Spieldaten aus dem Request-Body übernehmen
  const updatedGame = req.body;

  // ------------------------------
  // Aktualisierte Daten validieren
  // ------------------------------

  // Titel prüfen
  if (!updatedGame.title || !updatedGame.title.trim()) {
    return res.status(400).json({
      message: "Der Titel darf nicht leer sein!",
    });
  }

  // Titel bereinigen
  updatedGame.title = updatedGame.title.trim();

  // Genre prüfen
  if (!updatedGame.genre || !updatedGame.genre.trim()) {
    return res.status(400).json({
      message: "Das Genre darf nicht leer sein!",
    });
  }

  // Genre bereinigen
  updatedGame.genre = updatedGame.genre.trim();

  // Alter prüfen
  if (!Number.isFinite(updatedGame.age) || updatedGame.age <= 0) {
    return res.status(400).json({
      message: "Das Alter muss eine positive Zahl sein!",
    });
  }

  // Die Eigenschaften des alten Spiels mit den neuen Werten überschreiben
  // Object.assign() verändert das bestehende Objekt direkt
  Object.assign(game, updatedGame);

  console.log(games);

  // Erfolgsnachricht und aktualisiertes Spiel zurückgeben
  res.json({
    message: "Spiel erfolgreich aktualisiert!",
    game: game,
  });
});

// ==================================================
// DELETE – Spiel löschen
// ==================================================

// DELETE-Route, um ein vorhandenes Spiel aus dem Array zu entfernen
app.delete("/games/:id", (req, res) => {
  // Game-ID aus der URL auslesen und in eine Zahl umwandeln
  const gameId = Number(req.params.id);

  // Prüfen, ob die Game-ID eine gültige Zahl ist
  if (Number.isNaN(gameId)) {
    return res.status(400).json({
      message: "Ungültige Game-ID!",
    });
  }

  // Das zu löschende Spiel im Array finden
  const game = games.find((currentGame, index) => {
    return index === gameId - 1;
  });

  // Prüfen, ob das Spiel existiert
  if (!game) {
    return res.status(404).json({
      message: "Spiel nicht gefunden!",
    });
  }

  // Den Index des gefundenen Spiels im Array ermitteln
  const gameIndex = games.indexOf(game);

  // Das Spiel aus dem Array entfernen
  // Der zweite Parameter 1 bedeutet: genau ein Element entfernen
  games.splice(gameIndex, 1);

  console.log(games);

  // Erfolgsnachricht an den Client zurückgeben
  res.json({
    message: "Spiel erfolgreich gelöscht!",
  });
});

// ==================================================
// Server starten
// ==================================================

// Der Server hört auf Port 3000
// Sobald er gestartet wurde, erscheint eine Meldung in der Konsole
app.listen(3000, () => {
  console.log("GameShelf-Server läuft auf Port3000!");
});
