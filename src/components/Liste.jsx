import { useEffect, useState } from "react";


export default function Liste({ categorie }) {
    const [artisan, setArtisan] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/api/artisan/${ categorie }")
        .then((res) => res.json())
        .then((data) => {
            console.log(data);
            setArtisan(data);
        })
        .catch((err) => console.error(err));
    }, []);

    return(
    <div className="liste_container">
        <h1>{categorie}</h1>

        {artisan.map((a, index) => (
            <div key={a.id ?? index}>
                <pre>{JSON.stringify(a, null, 2)}</pre>
            </div>
        ))}
    </div>
    );
}