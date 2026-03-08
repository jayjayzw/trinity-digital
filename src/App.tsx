import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import FounderProfile from "./pages/FounderProfile";
import PortfolioChurch from "./pages/PortfolioChurch";
import PortfolioSchool from "./pages/PortfolioSchool";
import PortfolioBusiness from "./pages/PortfolioBusiness";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/founders/:slug" element={<FounderProfile />} />
        <Route path="/portfolio/church" element={<PortfolioChurch />} />
        <Route path="/portfolio/school" element={<PortfolioSchool />} />
        <Route path="/portfolio/business" element={<PortfolioBusiness />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;