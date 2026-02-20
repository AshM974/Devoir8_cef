import { useEffect, useState } from "react";
import Cards from "./Cards";

export default function ListeTop() {
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/api/artisan_Top")
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : data.artisans;
        setArtisans(list || []);
      })
      .catch(console.error);
  }, []);
return (
  <section className="container py-4">

    <div className="row g-3 justify-content-center">
      {artisans.map((a, index) => (
        <Cards key={a.id ?? index} artisan={a} />
      ))}
    </div>
  </section>
)};