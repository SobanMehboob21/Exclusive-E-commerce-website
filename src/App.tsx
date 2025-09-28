import "./App.css";
import Cart from "./components/Cart";
import Footer from './components/Footer';
import Header from './components/Header';
import Home from "./components/Home";
import NewAcc from './components/NewAcc';
import { Routes, Route } from "react-router"; 

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<NewAcc/>} />
        <Route path="/cart" element={<Cart/>} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
