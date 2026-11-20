import Navbar from "./components/Navbar";
import Herosection from "./components/Herosection";
import CategoriesSection from "./components/CategoriesSection";
import VisitShop from "./components/VisitShop";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Herosection />
      <CategoriesSection />
      <VisitShop />
      <Footer />
    </div>
  );
}

export default App;
