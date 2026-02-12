import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header>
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
    </header>
  );
}
