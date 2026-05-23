import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from "./pages/home";
import Animes from "./pages/Animes";
import SearchResults from "./pages/SearchResults";
import Manga from "./pages/Manga";
import AnimeDetails from "./pages/AnimeDetails";
function App() {
  
  return (
    <>
     <BrowserRouter>
     <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Animes" element={<Animes/>}/>
        <Route path="/SearchResults" element={<SearchResults/>}/>
        <Route path="/Manga" element={<Manga/>}/>
        <Route path="/AnimeDetails" element={<AnimeDetails/>}/>
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
