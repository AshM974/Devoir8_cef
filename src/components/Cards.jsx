// import "../styles/cards.css";
import "../styles/cards.css";
import { Link } from "react-router-dom";

export default function Cards({ artisan }) {
  return (
    <div className="col-12 col-md-6 col-lg-4">
      <Link to={`/artisan/${artisan.id}`} className="card_link">
        <div className="card_box">

          <h5 className="card_title">{artisan.Nom}</h5>

          <p className="card_line">
            <strong>Spécialité :</strong> {artisan["Spécialité"]}
          </p>

          <p className="card_line">
            <strong>Catégorie :</strong> {artisan.Catégorie}
          </p>

          <p className="card_line">
            <strong>Ville :</strong> {artisan.Ville}
          </p>

          <p className="card_rating">
            <strong>Note :</strong> ⭐ {artisan.Note}
          </p>

          {/* CTA */}
          <div className="card_cta">
            <span className="card_btn">
              Voir la fiche
            </span>
          </div>

        </div>
      </Link>
    </div>
  );
}