import "../styles/cards.css";
import { Link } from "react-router-dom";

export default function Cards({ artisan }) {
  const artisanId = artisan.id ?? artisan.ID; // sécurité

  return (
    <Link
      to={`/artisan/${artisanId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="card_link"
    >
      <div className="card">
        <h5 className="card_title">{artisan.Nom}</h5>

        <p className="card_specialite">
          <strong>Spécialité :</strong> {artisan["Spécialité"]}
        </p>

        <p className="card_category">
          <strong>Catégorie :</strong> {artisan["Catégorie"]}
        </p>

        <p className="card_location">
          <strong>Ville :</strong> {artisan.Ville}
        </p>

        <p className="card_rating">
          <strong>Note :</strong> ⭐ {artisan.Note}
        </p>
      </div>
    </Link>
  );
}
