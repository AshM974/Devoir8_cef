import {BrowserRouter, Routes, Route} from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Batiment from "./pages/Batiment";
import Services from "./pages/Services";
import Fabrication from "./pages/Fabrication";
import Alimentation from "./pages/Alimentation";



function App() {
    const [search, setSearch] = useState("");
    return (
        <BrowserRouter>
            <Header search={search} setSearch={setSearch}/>
            <main>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/batiment" element={<Batiment search={search} setSearch={setSearch}/>}/>
                    <Route path="/services" element={<Services search={search} setSearch={setSearch}/>}/>
                    <Route path="/fabrication" element={<Fabrication search={search} setSearch={setSearch}/>}/>
                    <Route path="/alimentation" element={<Alimentation search={search} setSearch={setSearch}/>}/>
                </Routes>
            </main>
            <Footer/>
        </BrowserRouter>
        
    )
}

export default App;