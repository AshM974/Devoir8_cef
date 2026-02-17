import "../styles/cards.css";

export default function Cards({ artisan }) {
  return (
    <div className="card">
      <h5 className="card_title">{artisan.Nom}</h5>

      <p className="card_specialite">
        <strong>Spécialité :</strong> {artisan["Spécialité"]}
      </p>

      <p className="card_category">
        <strong>Catégorie :</strong> {artisan.Catégorie}
      </p>

      <p className="card_location">
        <strong>Ville :</strong> {artisan.Ville}
      </p>

      <p className="card_rating">
        <strong>Note :</strong> ⭐ {artisan.Note}
      </p>
    </div>
  );
}