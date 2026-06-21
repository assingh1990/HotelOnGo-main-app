import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import CreateBooking from "./pages/CreateBooking";


function Home() {
  return <h1 style={{ padding: "20px" }}>Home Page 🚀</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-booking" element={<CreateBooking />} />
        <Route path="/booking/edit/:id" element={<CreateBooking />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;