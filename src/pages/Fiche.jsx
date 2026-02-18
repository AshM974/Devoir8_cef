import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Fiche() {
  const { id } = useParams();

  const [artisan, setArtisan] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    setArtisan(null);
    setError(false);

    fetch("http://localhost:3001/api/artisan/" + id)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => {
        
        const a = Array.isArray(data) ? data[0] : data;

        if (!a) {
          setError(true);
          return;
        }

        setArtisan(a);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      });
  }, [id]);

  
  if (error) return <p>Artisan introuvable.</p>;
  if (!artisan) return <p>Chargement...</p>;

  return (
    <div className="fiche_container">
      <div className="fiche_title">
        <h1>Fiche de {artisan.Nom}</h1>
      </div>

      <div className="fiche_left">
        <div className="fiche_specialite">
          <p>Spécialité : {artisan["Spécialité"]}</p>
        </div>

        <div className="fiche_localisation">
          <p>Ville : {artisan.Ville}</p>
        </div>

        <div className="fiche_rubrique">
          <p>A propos : {artisan["A Propos"]}</p>
        </div>

       
        <div className="fiche_categorie">
          <p>Catégorie : {artisan["Catégorie"]}</p>
        </div>

        <div className="fiche_email">
          <p>Email : {artisan.Email}</p>
        </div>
      </div>

      <div className="fiche_right">
        <div className="fiche_logo"></div>

        <div className="fiche_note">
          <p>Note : {artisan.Note}</p>
        </div>

        <div className="fiche_site">
          {artisan["Site Web"] ? (
            <a href={artisan["Site Web"]} target="_blank" rel="noreferrer">
              Voir le Site
            </a>
          ) : (
            <p>Pas de site web</p>
          )}
        </div>

        <div className="fiche_formulaire"></div>
      </div>
    </div>
  );
}
