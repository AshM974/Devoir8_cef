import { useEffect, useState } from "react";
import Cards from "./Cards";
import "../styles/liste.css";

export default function Liste({ categorie }) {
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    if (!categorie) return;

    fetch('http://localhost:3001/api/artisan/' + categorie)
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : data.artisans;
        setArtisans(list || []);
      })
      .catch((err) => console.error(err));
  }, [categorie]);

  return (
    <div className="liste_container">
      <div className="liste_title">
        <h1>{categorie}</h1>
      </div>
      <div className="liste_cards">
        {artisans.map((a, index) => (
        <Cards key={a.id ?? index} artisan={a} />
      ))}
      </div>
      

      
    </div>
  );
}