import "./App.css";
import "bootstrap";
import Header from "./components/Header";
import { Title } from "./components/Title";
import CardsContainer from "./components/CardsContainer";
import { useEffect, useState } from "react";
import type { Bike } from "./types";
import { AllFilters } from "./components/AllFilters";
import { Footer } from "./components/Footer";

function App() {
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [selectedFilter, setSelectedFilter] = useState("all");

  useEffect(() => {
    fetch("https://challenges.brainster.tech/ajax_data/data.json")
      .then((res) => res.json())
      .then((data) => setBikes(data.products))
      .catch((err) => console.error("Error:", err));
  }, []);

  const filteredBikes = bikes.filter((bike) => {
    if (selectedFilter === "all") return true;
    if (selectedFilter.startsWith("gender-")) {
      const gender = selectedFilter.split("-")[1].toUpperCase();
      return bike.gender === gender;
    }
    const brand = selectedFilter.replaceAll("-", " ").toUpperCase();
    return bike.brand.replaceAll("-", " ") === brand;
  });

  return (
    <div className="container bg-white">
      <Header />
      <Title />
      <div className="section-padding">
        <div className="row">
          <AllFilters
            bikes={bikes}
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
          />
          <div className="col-10">
            <CardsContainer bikes={filteredBikes} />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
