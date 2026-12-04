import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import App from "./App";
import PlayAndWin from "./pages/PlayAndWin";
import ArtHive from "./pages/ArtHive";
import KindNet from "./pages/KindNet";
import LexiesScrubs from "./pages/LexiesScrubs";
import NotFound from "./pages/NotFound";
import AboutUs from "./pages/AboutUs";
import Projects from "./pages/Projects";
import Shop from "./pages/Shop";
import RealArt from "./pages/RealArt";
import SignIn from "./pages/SignIn";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import QuizPage from "./pages/QuizPage";
import Pricing from "./pages/Pricing";
import HrPortfolio from "./pages/HrPortfolio";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/services" element={<Services />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/quiz" element={<QuizPage />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/play-and-win" element={<PlayAndWin />} />
      <Route path="/arthive" element={<ArtHive />} />
      <Route path="/kindnet" element={<KindNet />} />
      <Route path="/lexies-scrubs" element={<LexiesScrubs />} />
      <Route path="/fencing" element={<Navigate to="/lexies-scrubs" replace />} />
      <Route path="/art" element={<RealArt />} />
      <Route path="/member" element={<SignIn />} />
      <Route path="/HrPortfolio" element={<HrPortfolio />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
