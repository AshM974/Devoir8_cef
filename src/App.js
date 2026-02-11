
import {BrowserRouter, Routes, Route} from "react-router-dom";


import Home from "./pages/Home";
import Listes from "./pages/Listes";
import Artisan from "./pages/Artisan";
import Error from "./pages/Error404.jsx";

function App() {
    return (
        <BrowserRouter>
            <header>

            </header>
            <main>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/liste' element={<Listes />} />
                    <Route path='/artisan' element={<Artisan />} />
                    <Route path='/error' element={<Error />} />

                </Routes>
            </main>
            <footer>

            </footer>
        </BrowserRouter>
        
    )
}

export default App;