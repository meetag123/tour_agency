import React from 'react'
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from './component/Navbar'
import Hero from './pages/Hero'
import Services from "./pages/Services";
import TopDestinations from "./pages/TopDestinations";
import Steps from "./pages/Steps";
import Testimonials from "./pages/Testimonials";
import PartnerLogos from "./pages/PartnerLogos";
import Newsletter from "./pages/Newsletter";
import Footer from "./component/Footer";
import DestinationDetail from "./pages/DestinationDetail";
import BookingConfirmation from "./pages/BookingConfirmation";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/destination/:id" element={<DestinationDetail />} />
      <Route path="/booking-confirmation" element={<BookingConfirmation />} />
      <Route path="/" element={
        <>
          <Navbar/>
          <Hero />
          <Services />
          <TopDestinations />
          <Steps />
          <Testimonials />
          <PartnerLogos />
          <Newsletter />
          <Footer />
        </>
      } />
    </Routes>
  );
}

export default App