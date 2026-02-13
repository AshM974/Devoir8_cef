import { useParams } from "react-router-dom";

export default function Fiche() {
    const { id } = useParams();
    return (
        <div>
            <h1>Fiche Artisan</h1>
            <p>Page en construction</p>
            <p>ID dans l'URL:{id}</p>
        </div>
    );
}