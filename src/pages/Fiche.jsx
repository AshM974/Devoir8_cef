import { Helmet } from "react-helmet";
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
      .catch(() => setError("Impossible de charger la fiche artisan."));
  }, [id]);

  if (error) {
    return (
      <>
        <Helmet>
          <title>Erreur fiche artisan - Trouve ton artisan</title>
          <meta
            name="description"
            content="Une erreur est survenue lors du chargement de la fiche artisan."
          />
        </Helmet>
        <main className="container py-5">
          <p>{error}</p>
        </main>
      </>
    );
  }

  if (!artisan) {
    return (
      <>
        <Helmet>
          <title>Chargement... - Trouve ton artisan</title>
          <meta
            name="description"
            content="Chargement de la fiche artisan."
          />
        </Helmet>
        <main className="container py-5">
          <p>Chargement...</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>
          {artisan.nom} - {artisan.specialite} | Trouve ton artisan
        </title>
        <meta
          name="description"
          content={`${artisan.nom}, artisan spécialisé en ${artisan.specialite} à ${artisan.ville || artisan.localisation}. Découvrez sa fiche et contactez-le facilement.`}
        />
      </Helmet>

      <main>
        {/* ton contenu actuel de fiche */}
        <FormArtisan artisanNom={artisan.nom} />
      </main>
    </>
  );
}