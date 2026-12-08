const express = require("express");
const games = require("./games");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Willkommen bei GameShelf!",
    status: "online",
  });
});

app.get("/games", (req, res) => {
  res.json(games);
});

app.get("/games/:id", (req, res) => {
  const gameId = Number(req.params.id);

  if (Number.isNaN(gameId)) {
    return res.status(400).json({
      message: "Ungültige Game-ID!",
    });
  }

  const game = games.find((currentGame, index) => {
    return index === gameId - 1;
  });

  if (!game) {
    return res.status(404).json({
      message: "Spiel nicht gefunden!",
    });
  }

  console.log(game);

  res.json(game);
});

app.listen(3000, () => {
  console.log("GameShelf-Server läuft auf Port3000!");
});

app.post("/games", (req, res) => {
  const newGame = req.body;

  games.push(newGame);

  console.log(games);

  res.status(201).json({
    message: "Spiel erfolgreich hinzugefügt!",
    game: newGame,
  });
});
