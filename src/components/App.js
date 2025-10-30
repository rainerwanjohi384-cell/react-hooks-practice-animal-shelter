import React, { useState } from "react";
import Filters from "./Filters";
import PetBrowser from "./PetBrowser";

function App() {
  const [pets, setPets] = useState([]);
  const [filters, setFilters] = useState({ type: "all" });

  const handleChangeType = (type) => {
    setFilters({ type });
  };

  const handleFindPetsClick = () => {
    let url = "/api/pets";
    if (filters.type !== "all") {
      url += `?type=${filters.type}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => setPets(data));
  };

  return (
    <div className="ui container">
      <header>
        <h1 className="ui dividing header">Animal Shelter</h1>
      </header>

      <Filters
        filters={filters}
        onChangeType={handleChangeType}
        onFindPetsClick={handleFindPetsClick}
      />

      <PetBrowser pets={pets} />
    </div>
  );
}

export default App;