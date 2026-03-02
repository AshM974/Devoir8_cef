import { Link } from "react-router-dom";
import "../styles/sass/pages/notfound.scss";

export default function NotFound() {
    return ( 
    <div className="notfound_page">

        <div className="notfound_container">
            <h1>Erreur 404</h1>
            <h2>Page Introuvable</h2>
            <p>La page que vous cherchez n'existe pas.</p>

            <Link to="/" className="notfound_btn">
            Retour à l'accueil
            </Link>
        </div>
 
    </div>
    );
}