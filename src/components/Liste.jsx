import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";

import Cards from "./Cards";

export default function Liste({ categorie }) {
 const title = categorie
  ? `Artisans ${categorie} - Trouve ton artisan`
  : "Liste des artisans - Trouve ton artisan";

  const description = categorie
  ? `Découvrez les artisans de la catégorie ${categorie} en Auvergne Rhône-Alpes et contactez facilement un professionnel.`
  : "Consultez la liste complète des artisans en Auvergne Rhône-Alpes et trouvez rapidement le professionnel qu’il vous faut.";



  const [artisans, setArtisans] = useState([]);
  const [error, setError] = useState("");


  useEffect(() => {
    const url = categorie
      ? "http://localhost:3001/api/artisan/categorie/" + encodeURIComponent(categorie)
      : "http://localhost:3001/api/artisan";

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data) ? data : data.artisans;
        setArtisans(list || []);
        setError("");
      })
      .catch((err) => setError(String(err)));
  }, [categorie]);

  return (
    
    <section>
    <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Helmet>

    <div className="container py-4">
      <h1 className="mb-4">{categorie ?? "Tous les artisans"}</h1>

      {error && <div className="alert alert-danger">Erreur : {error}</div>}

      <div className="row g-3">
        {artisans.map((a, index) => (
          <Cards key={a.id ?? index} artisan={a} />
        ))}
      </div>

      {artisans.length === 0 && !error && (
        <div className="alert alert-warning mt-3">Aucun artisan trouvé</div>
      )}
    </div>


    </section>
  );
}