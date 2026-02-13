import { NavLink } from "react-router-dom";
import logo from "../assets/img/Logo.png";
import "../styles/global.css";
import "../styles/header.css"

export default function Header() {
  return (
    <header>
      <div className="header_container">
        <div className="header_logo">
          <img src={logo} alt="Logo du Site"/>
        </div>
        <div className="header_navbar"> 
          <nav>
            <ul>
              <li>
                <NavLink to="/batiment">Bâtiment</NavLink>
              </li>
              <li>
                <NavLink to="/services">Services</NavLink>
              </li>
              <li>
                <NavLink to="/fabrication">Fabrication</NavLink>
              </li>
              <li>
                <NavLink to="/alimentation">Alimentation</NavLink>
              </li>
            </ul>
          </nav>


        </div>

      

      {/* Barre de Recherche */}
        <div className="header_search">
          <input type="text" placeholder="Rechercher un artisan..." />
          <button type="submit">Rechercher</button>
        </div>
      </div>
    </header>
  );
}
