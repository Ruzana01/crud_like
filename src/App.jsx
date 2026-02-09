import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import InstrumentsList from "./pages/InstrumentsList_temp.jsx";
import InstrumentDetail from "./pages/InstrumentDetail_temp.jsx";


function App() {
  return (
    <BrowserRouter>
  <Header />
  <Home />
  <Profile />
  
  <Routes>
    <Route path="/" element={<InstrumentsList />} />
    <Route path="/instruments/:id" element={<InstrumentDetail />} />
  </Routes>
  
  <Footer />
</BrowserRouter>

  );
}


export default App