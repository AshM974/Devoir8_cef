import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import FormArtisan from "../components/FormArtisan";

export default function Fiche() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/api/artisan/" + id)
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then((data) => setArtisan(data))
      .catch((err) => setError(String(err)));
  }, [id]);

  if (error) {
    return <div className="fiche fiche_state fiche_state--error">Erreur : {error}</div>;
  }

  if (!artisan) {
    return <div className="fiche fiche_state">Chargement...</div>;
  }

  return (
    <main className="fiche">
      <header className="fiche_header">
        <h1 className="fiche_title">{artisan.Nom}</h1>
        <p className="fiche_meta">
          <span><strong>Spécialité :</strong> {artisan["Spécialité"]}</span>
          <span><strong>Ville :</strong> {artisan.Ville}</span>
          <span><strong>Note :</strong> ⭐ {artisan.Note}</span>
        </p>
      </header>

      <section className="fiche_grid">
        {/* Colonne gauche */}
        <article className="fiche_card">
          <h2 className="fiche_card_title">Détails</h2>

          <p className="fiche_line">
            <strong>Spécialité :</strong> {artisan["Spécialité"]}
          </p>
          <p className="fiche_line">
            <strong>Ville :</strong> {artisan.Ville}
          </p>
          <p className="fiche_line">
            <strong>Note :</strong> ⭐ {artisan.Note}
          </p>
        </article>

        {/* Colonne droite */}
        <aside className="fiche_aside">
          <div className="fiche_card">
            <h2 className="fiche_card_title">Contact</h2>
            <FormArtisan artisanNom={artisan.Nom} />
          </div>
        </aside>
      </section>
    </main>
  );
}