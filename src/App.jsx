import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SymptomChecker from "./pages/SymptomChecker";
import Reports from "./pages/Reports";
import PrescriptionOCR from "./pages/PrescriptionOCR";
import Chatbot from "./pages/Chatbot";
import Doctors from "./pages/Doctors";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/symptoms" element={<SymptomChecker />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/ocr" element={<PrescriptionOCR />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
            
      <Footer />

    </BrowserRouter>
  );
}

export default App;