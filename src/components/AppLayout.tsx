import React from "react";
import Navbar from "./sections/Navbar";
import HeroSection from "./sections/HeroSection";
import ServicesSection from "./sections/ServicesSection";
import ProjectGallery from "./sections/ProjectGallery";
import TestimonialsSection from "./sections/TestimonialsSection";
import WhyChooseMe from "./sections/WhyChooseMe";
import EmergencyBanner from "./sections/EmergencyBanner";
import ServiceArea from "./sections/ServiceArea";
import ContactSection from "./sections/ContactSection";
import Footer from "./sections/Footer";
import FloatingContact from "./sections/FloatingContact";
import BookingSection from "./sections/BookingSection";

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ProjectGallery />
      <EmergencyBanner />
      <BookingSection />
      <WhyChooseMe />
      <TestimonialsSection />
      <ServiceArea />
      <ContactSection />
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default AppLayout;
