import { useState } from "react";
import "./App.css";
import Header from "../Header/Header.jsx";
import Main from "../Main/Main.jsx";
import Footer from "../Footer/Footer.jsx";
import { defaultClothingItems } from "../../utils/clothingItems.js";

function App() {
  const [clothingItems] = useState(defaultClothingItems);
  const [weatherData] = useState({ type: "hot", temp: { F: 95 } });

  return (
    <div className="page">
      <div className="page__content">
        <Header />
        <Main weatherData={weatherData} clothingItems={clothingItems} />
        <Footer />
      </div>
    </div>
  );
}

export default App;