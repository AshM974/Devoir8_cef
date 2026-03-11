import { BrowserRouter, Routes, Route } from "react-router-dom";

import 'bootstrap/dist/css/bootstrap.min.css';


import "./styles/sass/global.scss";


import Header from "./components/Header";
import Footer from "./components/Footer";
import Liste from "./components/Liste";

import Home from "./pages/Home";
import Fiche from "./pages/Fiche";
import Recherche from "./pages/Recherche";

import Batiment from "./pages/categories/Batiment";
import Services from "./pages/categories/Services";
import Fabrication from "./pages/categories/Fabrication";
import Alimentation from "./pages/categories/Alimentation";

import MentionsLegales from "./pages/legal/MentionsLegales";
import DonneesPersonnelles from "./pages/legal/DonneesPersonnelles";
import Accessibilite from "./pages/legal/Accessibilite";
import Cookies from "./pages/legal/Cookies";

import NotFound from "./pages/NotFound";


export default function App() {
  return (

    

    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artisans" element={<Liste />} />
        <Route path="/artisan/:id" element={<Fiche />} />
        <Route path="/recherche" element={<Recherche />} />

        {/* Catégories */}
        <Route path="/batiment" element={<Batiment />} />
        <Route path="/services" element={<Services />} />
        <Route path="/fabrication" element={<Fabrication />} />
        <Route path="/alimentation" element={<Alimentation />} />

        {/* Légal */}
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/donnees-personnelles" element={<DonneesPersonnelles />} />
        <Route path="/accessibilite" element={<Accessibilite />} />
        <Route path="/cookies" element={<Cookies />} />

        {/* Page 404 */} 
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
