import { Routes, Route } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TheHook from "@/components/sections/TheHook";
import Schedule from "@/components/sections/Schedule";
import Speakers from "@/components/sections/Speakers";
import Audience from "@/components/sections/Audience";
import PartnersMarquee from "@/components/sections/PartnersMarquee";
import FinalCTA from "@/components/sections/FinalCTA";
import AuthPage from "@/components/auth/AuthPage";
import DashboardPage from "@/components/auth/DashboardPage";

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground break-keep">
      <Navbar />
      <main>
        <Hero />
        <TheHook />
        <Schedule />
        <Speakers />
        <Audience />
        <PartnersMarquee />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
    </Routes>
  );
}
