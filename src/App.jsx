import Navbar from "./components/Navbar";
import Herosection from "./components/Herosection";
import CategoriesSection from "./components/CategoriesSection";
import AnimalsSection from "./components/AnimalsSection";
import VisitShop from "./components/VisitShop";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main id="main-content">
        <Herosection />
        <CategoriesSection />
        <AnimalsSection />
        <VisitShop />
      </main>
      <Footer />
    </div>
  );
}

export default App;
