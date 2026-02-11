import { NavLink } from 'react-router-dom';

import Logo from '../assets/Logo.png';

export default function Header({query, setQuery}) {
    return(
        <header>
            <div className="header_logo">
                <img src={Logo} alt="Logo du site" />
            </div>

            <div className="header_nav">
                <NavLink to="/">Accueil</NavLink>
                <NavLink to="/batiment">Bâtiment</NavLink>
                <NavLink to="/services">Services</NavLink>
                <NavLink to="/fabrication">Fabrication</NavLink>
                <NavLink to="/alimentation">Alimentation</NavLink>
            </div>

            <div className="header_search">
                <input
                    type='search'
                    placeholder='Rechercher un artisan...'
                    value={query}
                    onChange={(e) => setQuery(e.target.vaue)}
                />
            </div> 
        </header>
    );
}