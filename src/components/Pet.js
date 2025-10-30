// src/Pet.js
import React from "react";

function Pet({ pet, onAdoptPet }) {
  const { id, name, type, age, weight, gender, isAdopted } = pet;

  function handleAdopt() {
    if (!isAdopted) {
      onAdoptPet(id);
    }
  }

  return (
    <div className="card" data-testid="pet">
      <div className="content">
        <div className="header">
          {name} {gender === "male" ? "♂" : "♀"}
        </div>
        <div className="meta">{type}</div>
        <div className="description">
          <p>Age: {age}</p>
          <p>Weight: {weight}</p>
        </div>
      </div>
      <div className="extra content">
        <button
          className={`ui ${isAdopted ? "disabled" : "primary"} button`}
          onClick={handleAdopt}
        >
          {isAdopted ? "Already adopted" : "Adopt pet"}
        </button>
      </div>
    </div>
  );
}

export default Pet;