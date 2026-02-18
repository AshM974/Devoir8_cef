import { useEffect, useState } from "react";
import Cards from "./Cards";

export default function ListeTop({ }) {
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {

    fetch('http://localhost:3001/api/artisan_Top' )  // changer ici / 
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : data.artisans;
        setArtisans(list || [data.artisans]);
      })
      .catch((err) => console.error(err));
  });

  return (
    <div className="liste_top_container">

      {artisans.map((a, index) => (
        <Cards key={a.id ?? index} artisan={a} />
      ))}
    </div>
  );
}