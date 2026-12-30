import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { AboutPage } from "./pages/AboutPage";
import { BasicsPage } from "./pages/BasicsPage";
import { CookPage } from "./pages/CookPage";
import { HomePage } from "./pages/HomePage";
import ResultsPage, { NotFound } from "./pages/ResultsPage";
import { SearchPage } from "./pages/SearchPage";

const App = () => (
  <BrowserRouter>
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/results/:id" element={<ResultsPage />} />
        <Route path="/results/:id/cook" element={<CookPage />} />
        <Route path="/basics" element={<BasicsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  </BrowserRouter>
);

export default App;
