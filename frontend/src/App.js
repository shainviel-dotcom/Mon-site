import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Toaster } from "./components/ui/sonner";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import WorkdesignPage from "./pages/WorkdesignPage";
import JeuxPage from "./pages/JeuxPage";
import LaTeXPage from "./pages/LaTeXPage";
import ContactPage from "./pages/ContactPage";
import AdminPage from "./pages/AdminPage";
import LegalPage from "./pages/LegalPage";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const testConnection = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log('Backend connected:', response.data.message);
    } catch (e) {
      console.error('Backend connection failed:', e);
    }
  };

  useEffect(() => {
    testConnection();
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <div className="min-h-screen bg-page text-primary">
          <Routes>
            {/* Admin route - no header/footer */}
            <Route path="/admin-secret-shain85" element={<AdminPage />} />
            
            {/* Public routes with header/footer */}
            <Route path="/" element={
              <>
                <Header />
                <main>
                  <HomePage />
                </main>
                <Footer />
              </>
            } />
            <Route path="/workdesign" element={
              <>
                <Header />
                <main>
                  <WorkdesignPage />
                </main>
                <Footer />
              </>
            } />
            <Route path="/jeux" element={
              <>
                <Header />
                <main>
                  <JeuxPage />
                </main>
                <Footer />
              </>
            } />
            <Route path="/latex" element={
              <>
                <Header />
                <main>
                  <LaTeXPage />
                </main>
                <Footer />
              </>
            } />
            <Route path="/contact" element={
              <>
                <Header />
                <main>
                  <ContactPage />
                </main>
                <Footer />
              </>
            } />
            <Route path="/mentions-legales" element={
              <>
                <Header />
                <main>
                  <LegalPage />
                </main>
                <Footer />
              </>
            } />
          </Routes>
          <Toaster />
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;