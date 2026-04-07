// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import InstrumentsList from "./pages/InstrumentsList_temp.jsx";
import InstrumentDetail from "./pages/InstrumentDetail_temp.jsx";
import Login from "./components/Login";
import Register from "./components/Register";
import TodosList from "./pages/TodosList";     
import TodoDetail from "./pages/TodoDetail";    

function App() {
  return (
    <BrowserRouter>
      <Header />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/instruments" element={<InstrumentsList />} />
        <Route path="/instruments/:id" element={<InstrumentDetail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
      
        <Route path="/todos" element={<TodosList />} />
        <Route path="/todos/:id" element={<TodoDetail />} />
      </Routes>
      
      <Footer />
    </BrowserRouter>
  );
}

export default App;