import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { SearchProvider } from "./context/SearchContext";
import { Toaster } from "./components/ui/sonner";
import SearchModal from "./components/SearchModal";

// Pages
import HomePage from "./pages/HomePage";
import HistoriaPage from "./pages/HistoriaPage";
import TimePage from "./pages/TimePage";
import NoticiasPage from "./pages/NoticiasPage";
import SejaSocioPage from "./pages/SejaSocioPage";
import SocioProprietarioPage from "./pages/SocioProprietarioPage";
import LojaPage from "./pages/LojaPage";
import ContatoPage from "./pages/ContatoPage";
import SocioTorcedorPage from "./pages/SocioTorcedorPage";
import CheckoutPage from "./pages/CheckoutPage";
import PrivacidadePage from "./pages/PrivacidadePage";
import TermosPage from "./pages/TermosPage";
import EstadioPage from "./pages/EstadioPage";
import InstalacoesPage from "./pages/InstalacoesPage";
import EscolinhasPage from "./pages/EscolinhasPage";
import ParceirosPage from "./pages/ParceirosPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <SearchProvider>
          <CartProvider>
            <SearchModal />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/historia" element={<HistoriaPage />} />
              <Route path="/time" element={<TimePage />} />
              <Route path="/noticias" element={<NoticiasPage />} />
              <Route path="/seja-socio" element={<SejaSocioPage />} />
              <Route path="/socio-proprietario" element={<SocioProprietarioPage />} />
              <Route path="/socio-torcedor" element={<SocioTorcedorPage />} />
              <Route path="/loja" element={<LojaPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/contato" element={<ContatoPage />} />
              <Route path="/privacidade" element={<PrivacidadePage />} />
              <Route path="/termos" element={<TermosPage />} />
              <Route path="/estadio" element={<EstadioPage />} />
              <Route path="/instalacoes" element={<InstalacoesPage />} />
              <Route path="/escolinhas" element={<EscolinhasPage />} />
              <Route path="/parceiros" element={<ParceirosPage />} />
            </Routes>
            <Toaster />
          </CartProvider>
        </SearchProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
