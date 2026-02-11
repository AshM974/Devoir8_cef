import { NavLink } from "react-router-dom";

export default function Footer() {
    return(
        <footer>
            <div className="footer_menu">
                <h3>Menu :</h3>
                <ul>
                    <li><NavLink to='/mentionslegales'>Mentions Légales</NavLink></li>
                    <li><NavLink to='/donneepersos'>Données Personelles</NavLink></li>
                    <li><NavLink to='/accessibilite'>Accessibilité</NavLink></li>
                    <li><NavLink to='/cookies'>Cookies</NavLink></li>
                    <li>...</li>
                </ul>
            </div>

            <div className="footer_contact">
                <h3>Nous contacter: </h3>
                <p>101 cours Charlemagne</p>
                <p>CS 20033</p>
                <p>69269 LYON CEDEX 02</p>
                <p>+33 (0)4 26 73 40 00</p>
            </div>
        </footer>
    )
}
 
