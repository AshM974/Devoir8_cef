
import { Helmet } from "react-helmet";
import ListeTop from "../components/Liste_top";


export default function Home() {
  return (
    <section>

      <Helmet>
        <title>Trouve ton artisan - Région Auvergne Rhône-Alpes</title>
        <meta
          name="description"
          content="Trouvez facilement un artisan en Auvergne Rhône-Alpes dans les catégories bâtiment, services, fabrication et alimentation."
        />
      </Helmet>    

      <main>
        {/* Section Intro */}
        <section className="py-5 bg-light">
          <div className="container text-center">
            <h1 className="fw-bold mb-3">Trouvez l’artisan qu’il vous faut</h1>

            {/* ✅ PAS de <ol> dans <p> */}
            <ol className="home_steps mx-auto mb-4">
              <li>Choisir la catégorie dans le menu.</li>
              <li>Choisir un artisan.</li>
              <li>Le contacter via le formulaire de contact.</li>
              <li>Une réponse sera apportée sous 48 heures.</li>
            </ol>

            <a href="/artisans" className="btn btn-primary btn-lg">
              Voir tous les artisans
            </a>
          </div>
        </section>

        {/* Section Top Artisans */}
        <section className="py-5">
          <div className="container">
            <h2 className="text-center mb-4">Nos artisans les mieux notés ⭐</h2>

            {/* ✅ on ne met plus row ici si ListeTop gère déjà l’affichage */}
            <ListeTop />
          </div>
        </section>
      </main>


    </section> 
  );
}