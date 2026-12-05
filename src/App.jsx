import { Route, Routes } from "react-router-dom";
import About from "./pages/About";
import ArticleDetail from "./pages/ArticleDetail";
import Articles from "./pages/Articles";
import Detail from "./pages/Detail";
import Home from "./pages/Home";
import NavBar from "./pages/NavBar";
import NotFound from "./pages/NotFound";

function App() {
    return (
        <>
            <NavBar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/articles" element={<Articles />} />
                <Route path="/articles/:id" element={<ArticleDetail />} />
                <Route path="/detail" element={<Detail />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}

export default App;
