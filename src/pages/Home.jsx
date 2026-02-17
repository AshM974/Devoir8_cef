import ListeTop from "../components/Liste_top";

import "../styles/listetop.css";

export default function Home() {
  return <div className="home_container">
        <h2>Comment trouver ton artisan ? </h2>

          <ol>
              <li>Choisir la catégorie dans le menu.</li>
              <li>Coisir un artisan.</li>
              <li>Le contacter via le formulaire de contact.</li>
              <li>Une réponse ser aapportée sous  48 heure.</li>
          </ol>

        <h2>Le Top des Artisans :</h2>
        <div className="home_top">
            <ListeTop/>
        </div>
  </div>
}
