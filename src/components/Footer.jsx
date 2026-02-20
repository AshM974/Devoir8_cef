import { NavLink } from "react-router-dom";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="bg-light border-top mt-auto">
      <div className="container py-4">
        <div className="row g-4">

          {/* Colonne 1 : Pages légales */}
          <div className="col-12 col-md-6">
            <h5 className="fw-bold mb-3">Pages légales</h5>
            <ul className="list-unstyled mb-0">
              <li className="mb-2">
                <NavLink className="text-decoration-none" to="/mentions-legales">
                  Mentions légales
                </NavLink>
              </li>
              <li className="mb-2">
                <NavLink className="text-decoration-none" to="/donnees-personnelles">
                  Données personnelles
                </NavLink>
              </li>
              <li className="mb-2">
                <NavLink className="text-decoration-none" to="/accessibilite">
                  Accessibilité
                </NavLink>
              </li>
              <li>
                <NavLink className="text-decoration-none" to="/cookies">
                  Cookies
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Colonne 2 : Contact Lyon */}
          <div className="col-12 col-md-6">
            <h5 className="fw-bold mb-3">Contact – Lyon</h5>
            <address className="mb-2">
              101 cours Charlemagne<br />
              CS 20033<br />
              69269 LYON CEDEX 02<br />
              France
            </address>
            <p className="mb-0">
              <a className="text-decoration-none" href="tel:+33426734000">
                +33 (0)4 26 73 40 00
              </a>
            </p>
          </div>

        </div>

        <hr className="my-4" />

        <p className="text-center text-muted small mb-0">
          © {new Date().getFullYear()} Mon Artisan — Tous droits réservés
        </p>
      </div>
    </footer>
  );
}
