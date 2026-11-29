//Lektion 1 - Arrays und Objekte

/* const myGames = [
  {
    title: "Skyrim",
    genre: "Open World RPG",
    releaseYear: 2011,
  },
  {
    title: "GTA IV",
    genre: "Open World RPG",
    releaseYear: 2013,
  },
  {
    title: "Sims 4",
    genre: "Simulation",
    releaseYear: 2014,
  },
];

console.log(myGames[0].title, myGames[1].genre, myGames[2].releaseYear);

//Lektion 2 – Funktionen, Arrow Functions und Callbacks

const games = [
    "Tierfreunde",
    "Bunte Bausteine",
    "Waldabenteuer"
];


//Übung 02.1
function showGame(title) {
  console.log("Ich wähle das Spiel: " + title);
}

showGame("Peppa Wutz");
showGame("Paw Patrol");
showGame("Astro Bot");

//Übung 02.2
const showGame = (title) => {
  return "Ich wähle das Spiel: " + title;
};

console.log(showGame("Paw Patrol"));

//Übung 02.3
const games = ["Tierfreunde", "Bunte Bausteine", "Waldabenteuer"];

games.forEach((title) => {
  console.log("Ich wähle das Spiel: " + title);
});

const games = [
  { title: "Tierfreunde", genre: "Simulation", age: 4 },
  { title: "Waldabenteuer", genre: "Adventure", age: 6 },
  { title: "Bunte Bausteine", genre: "Kreativität", age: 3 },
];

const genres = games.map((game) => {
  return game.genre;
});

console.log(genres);

const gameDescriptions = games.map((game) => {
  return (
    game.title +
    " gehört zum Genre " +
    game.genre +
    " und ist ab " +
    game.age +
    " Jahren geeignet."
  );
});
console.log(gameDescriptions);

const games = [
  { title: "Tierfreunde", genre: "Simulation", age: 4 },
  { title: "Waldabenteuer", genre: "Adventure", age: 6 },
  { title: "Bunte Bausteine", genre: "Kreativität", age: 3 },
  { title: "Kleine Entdecker", genre: "Adventure", age: 8 },
];

const adventureGames = games.filter((game) => game.genre === "Adventure");
console.log(adventureGames); */

/* const games = [
  { title: "Tierfreunde", genre: "Simulation", age: 4 },
  { title: "Waldabenteuer", genre: "Adventure", age: 6 },
  { title: "Bunte Bausteine", genre: "Kreativität", age: 3 },
  { title: "Kleine Entdecker", genre: "Adventure", age: 8 },
];

const gameForEight = games.find((game) => game.age === 8);
console.log(gameForEight); */

/* const game = {
  title: "Kleine Entdecker",
  genre: "Adventure",
  age: 8,
  developer: "Pixel Studio",
};

const { title: gameName, developer: studio } = game;
console.log(gameName, studio); */

/* const games = ["Tierfreunde", "Waldabenteuer", "Kleine Entdecker"];

const [favoriteGame, secondFavoriteGame] = games;
console.log(favoriteGame, secondFavoriteGame);
 */

/* Erstelle eine asynchrone Funktion namens loadFavoriteGame.
- Verwende ein Promise namens gamePromise, das erfolgreich den Wert "Tierfreunde" zurückgibt.
- Erstelle eine Funktion loadFavoriteGame() mit async.
- Hole das Ergebnis mit await und speichere es in einer Variablen namens favoriteGame.
- Gib anschließend "Mein Lieblingsspiel: Tierfreunde" mithilfe der Variablen aus. */

/* const gamePromise = Promise.resolve("Tierfreunde");

async function loadFavoriteGame() {
  const favoriteGame = await gamePromise;

  console.log("Mein Lieblingsspiel: " + favoriteGame);
  console.log("Spiel erfolgreich geladen!");
}

loadFavoriteGame(); */

/* Schreibe eine Funktion loadGames(), die:
1. async verwendet.
2. try/catch verwendet.
3. Mit await das Ergebnis in games speichert.
4. Im Erfolgsfall "Spiel geladen: " und den Spielnamen ausgibt.
5. Im Fehlerfall "Ladefehler: " und die Fehlermeldung ausgibt.
6. Die Funktion aufruft. */

/* const gamePromise = Promise.resolve("Tierfreunde");

async function loadGames() {
  try {
    const games = await gamePromise;
    console.log("Spiel geladen: " + games);
  } catch (error) {
    console.log("Ladefehler: " + error);
  }
}

loadGames(); */

/* async function loadGames() {
  try {
    const response = await fetch("https://example.com/games");
    if (!response.ok) {
      throw new Error("Spiele konnten nicht geladen werden.");
    }
    console.log("Spiele erfolgreich geladen.");
  } catch (error) {
    console.log("Fehler beim Laden: " + error.message);
  }
}

loadGames(); */

/*  const games = [
    { title: "Tierfreunde", genre: "Simulation", age: 4 },
    { title: "Waldabenteuer", genre: "Adventure", age: 6 },
  ]; */

/* async function loadGames() {
  const response = await fetch("https://example.com/games");

  const gamesData = await response.json();

  console.log(gamesData[0].title);
}

loadGames(); */

/* const gamesData = [
  { title: "Tierfreunde", genre: "Simulation", age: 4 },
  { title: "Waldabenteuer", genre: "Adventure", age: 6 },
  { title: "Kleine Entdecker", genre: "Adventure", age: 8 },
];

const gameInfo = gamesData.map((game) => ({
  title: game.title,
  age: game.age,
}));

console.log(gameInfo); */

async function loadGames() {
  const response = await fetch("https://example.com/games");
  const gamesData = await response.json();
  const gameInfo = gamesData.map((game) => ({
    title: game.title,
  }));
  console.log(gameInfo);
}

loadGames();
