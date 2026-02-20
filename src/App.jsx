import CompanyLogo from "./components/CompanyLogo.jsx";
import FeaturesSection from "./components/FeaturesSection.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import MonitorSection from "./components/MonitorSection.jsx";
import NavBar from "./components/NavBar.jsx";
import NewsletterSection from "./components/NewsletterSection.jsx";
import PricingSection from "./components/PricingSection.jsx";
import PurposeSection from "./components/PurposeSection.jsx";
import ScheduleSection from "./components/ScheduleSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import TestimonialSection from "./components/TestimonialSection.jsx";

function App() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#05080f] text-white">
      <div className="absolute inset-0 
  bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),
      linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
  bg-[size:40px_40px] pointer-events-none -z-10">
      </div>
      <div className="absolute -top-28 -left-28 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/20 to-pink-500/20 rounded-full blur-[80px] -z-10"></div>
      <div className="overflow-hidden">
        <NavBar />
        <Hero />
        <CompanyLogo />
        <PurposeSection />
        <FeaturesSection />
        <ScheduleSection />
        <MonitorSection />
        <PricingSection />
        <ServicesSection />
        <TestimonialSection />
        <NewsletterSection />
        <Footer />
      </div>
    </main>
  );
}

export default App;
