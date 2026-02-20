import { NavLink, Link } from "react-router-dom";
import logo from "../assets/img/Logo.png";

export default function Header() {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container">

          {/* Logo */}
          <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
            <img src={logo} alt="Logo du site" style={{ height: "40px" }} />
            <span className="fw-bold">Mon Artisan</span>
          </Link>

          {/* Burger menu */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menu */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

              <li className="nav-item">
                <NavLink to="/batiment" className="nav-link">
                  Bâtiment
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/services" className="nav-link">
                  Services
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/fabrication" className="nav-link">
                  Fabrication
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/alimentation" className="nav-link">
                  Alimentation
                </NavLink>
              </li>

            </ul>

            {/* Barre de recherche */}
            <form className="d-flex" onSubmit={(e) => e.preventDefault()}>
              <input
                className="form-control me-2"
                type="search"
                placeholder="Rechercher un artisan..."
                aria-label="Search"
              />
              <button className="btn btn-outline-primary" type="submit">
                Rechercher
              </button>
            </form>

          </div>

        </div>
      </nav>
    </header>
  );
}