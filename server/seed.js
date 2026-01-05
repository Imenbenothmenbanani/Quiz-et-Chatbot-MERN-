// seed.js
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

// --------------- Config MongoDB ----------------
const MONGO_URI = "mongodb://127.0.0.1:27017/quizzy"; // Remplace "quizdb" par le nom de ta DB

// --------------- Schéma MongoDB ----------------
const infractionSchema = new mongoose.Schema({
  id: Number,
  categorie: String,
  infraction: String,
  description: String,
  article: String,
  sanction_prison: String,
  sanction_amende: String,
  aggravation: String,
  mots_cles: [String],
  exemples: [String],
});

const Infraction = mongoose.model("Infraction", infractionSchema);

// --------------- Connexion ----------------
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("MongoDB connecté !");
    importData();
  })
  .catch((err) => console.error("Erreur connexion MongoDB:", err));

// --------------- Importer les données ----------------
async function importData() {
  try {
    const filePath = path.join(__dirname, "database.json");
    const jsonData = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    if (!jsonData.infractions || !Array.isArray(jsonData.infractions)) {
      console.error("Aucune infraction trouvée dans le fichier JSON !");
      return;
    }

    // Supprime les anciennes données
    await Infraction.deleteMany({});
    console.log("Anciennes infractions supprimées.");

    // Insérer les nouvelles
    await Infraction.insertMany(jsonData.infractions);
    console.log(`${jsonData.infractions.length} infractions ajoutées avec succès !`);

    mongoose.disconnect();
  } catch (err) {
    console.error("Erreur lors de l'importation :", err);
  }
}
