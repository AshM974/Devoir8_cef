import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer>
      <div>
        <h3>Pages légales</h3>
        <ul>
          <li>
            <NavLink to="/mentions-legales">Mentions légales</NavLink>
          </li>
          <li>
            <NavLink to="/donnees-personnelles">Données personnelles</NavLink>
          </li>
          <li>
            <NavLink to="/accessibilite">Accessibilité</NavLink>
          </li>
          <li>
            <NavLink to="/cookies">Cookies</NavLink>
          </li>
        </ul>
      </div>

      <div>
        <h3>Contact — Antenne de Lyon</h3>
        <address>
          101 cours Charlemagne <br />
          CS 20033 <br />
          69269 LYON CEDEX 02 <br />
          France <br />
          +33 (0)4 26 73 40 00
        </address>
      </div>
    </footer>
  );
}
