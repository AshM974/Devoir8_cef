import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import Cards from "../components/Cards";

export default function Recherche() {
  const [artisans, setArtisans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q") || "";

  useEffect(() => {
    if (!query.trim()) {
      setArtisans([]);
      return;
    }

    setLoading(true);
    setError("");

    fetch(`http://localhost:3001/api/recherche?nom=${encodeURIComponent(query)}`)
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data) ? data : data.artisans;
        setArtisans(list || []);
      })
      .catch(() => setError("Erreur lors de la recherche."))
      .finally(() => setLoading(false));
  }, [query]);

  return (
    <section>

      <Helmet>
        <title>Résultats de recherche - Trouve ton artisan</title>
        <meta
          name="description"
          content="Retrouvez les artisans correspondant à votre recherche sur Trouve ton artisan."
        />
      </Helmet>

          <div className="liste_container">
      <h1>Résultats pour : "{query}"</h1>

      {loading && <p>Chargement…</p>}
      {error && <p>{error}</p>}

      {!loading && !error && artisans.length === 0 && (
        <p>Aucun artisan trouvé.</p>
      )}

      {!loading && !error && artisans.map((a, index) => (
        <Cards key={a.id ?? index} artisan={a} />
      ))}
    </div>

    </section>
  );
}