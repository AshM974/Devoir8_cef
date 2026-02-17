const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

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


app.get("/api/artisan/:categorie", async (req, res) => {
  try {
    const categorie = req.params.categorie; // ex: batiment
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