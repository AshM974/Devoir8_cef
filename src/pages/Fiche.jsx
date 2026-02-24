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
    return <div className="container py-4 alert alert-danger">Erreur : {error}</div>;
  }

  if (!artisan) {
    return <div className="container py-4">Chargement...</div>;
  }

  return (
    <div className="container py-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h1 className="h3">{artisan.Nom}</h1>
          <p className="mb-1"><strong>Spécialité :</strong> {artisan["Spécialité"]}</p>
          <p className="mb-1"><strong>Ville :</strong> {artisan.Ville}</p>
          <p className="mb-0"><strong>Note :</strong> ⭐ {artisan.Note}</p>
        </div>
      </div>

      <FormArtisan artisanNom={artisan.Nom} />

    </div>
  );
}