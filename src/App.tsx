import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NavBar, Footer } from "./components/Shared";

// Pages
import HomePage from "./pages/HomePage";
import OpenLoopPage from "./pages/OpenLoopPage";
import PacedEducationPage from "./pages/PacedEducationPage";
import AxisFlipPage from "./pages/AxisFlipPage";
import PurposeLearningPage from "./pages/PurposeLearningPage";
import BuildPage from "./pages/BuildPage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white font-sans text-gray-800 antialiased selection:bg-green-200 flex flex-col">
        <NavBar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/open-loop-university" element={<OpenLoopPage />} />
            <Route path="/paced-education" element={<PacedEducationPage />} />
            <Route path="/axis-flip" element={<AxisFlipPage />} />
            <Route path="/purpose-learning" element={<PurposeLearningPage />} />
            <Route path="/build" element={<BuildPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
