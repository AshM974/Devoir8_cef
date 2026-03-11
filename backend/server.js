const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const nodemailer = require("nodemailer");


const app = express();

app.use(cors());
app.use(express.json());

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'NouveauMotDePasseRoot', 
    database: 'trouver_artisan'
 }



app.get("/api/ping", (req, res) => {
  res.json({ message: "API OK" });
});

/* Lister tout les artisans */
app.get("/api/artisan", async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.query("SELECT * FROM liste_artisan"); // ✅ table = artisan
    await connection.end();
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

/* Lister tout les artisans par catégorie */
app.get("/api/artisan/categorie/:categorie", async (req, res) => {
  try {
    const categorie = req.params.categorie;
    const connection = await mysql.createConnection(dbConfig);

    const [rows] = await connection.query(
      "SELECT * FROM liste_artisan WHERE Catégorie = ?",
      [categorie]
    );

    await connection.end();
    res.json(rows);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});


/* Afficher un Artisan par ID */

app.get("/api/artisan/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "ID invalide" });
    }

    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.query(
      "SELECT * FROM liste_artisan WHERE id = ?",
      [id]
    );
    await connection.end();

    res.json(rows[0] || null);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

/* Rechercher un artisan par nom */
app.get("/api/recherche", async (req, res) => {
  try {
    const nom = String(req.query.nom ?? "").trim();

    if (!nom) {
      return res.json([]); // pas de recherche => liste vide
    }

    const connection = await mysql.createConnection(dbConfig);

    // Recherche sur le champ "Nom" (comme demandé dans le brief)
    const [rows] = await connection.query(
      "SELECT * FROM liste_artisan WHERE Nom LIKE ?",
      [`%${nom}%`]
    );

    await connection.end();
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});


/* Lister le Top Artisan */
app.get("/api/artisan_Top" ,async (req, res) => {
  try{
       const connection = await mysql.createConnection(dbConfig);
        const [rows] = await connection.query("SELECT * FROM `liste_artisan` WHERE Top = 'TRUE'");
  
  await connection.end();
  res.json(rows);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Erreur serveur" });
  }
} );

app.listen(3001, () => {
    console.log('Backend lancé sur le port 3001');
});


/* Formulaire d'envoi d'email à un artisan */
app.post("/api/contact", async (req, res) => {

  const { nom, email, objet, message, artisanEmail } = req.body;

  try {

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "tonmail@gmail.com",
        pass: "motdepasse"
      }
    });

    await transporter.sendMail({
      from: email,
      to: artisanEmail,
      subject: objet,
      text: `
Nom : ${nom}
Email : ${email}

Message :
${message}
`
    });

    res.json({ message: "Email envoyé" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur envoi email" });
  }

});