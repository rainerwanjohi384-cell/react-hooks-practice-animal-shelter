import React from "react";

function Filters({ filters, onChangeType, onFindPetsClick }) {
  return (
    <div className="ui form">
      <h3>Filter pets by type</h3>

      {/* Label must use htmlFor in React */}
      <label htmlFor="type">Type</label>
      <select
        id="type"
        name="type"
        className="ui dropdown"
        value={filters.type}
        onChange={(e) => onChangeType(e.target.value)}
      >
        <option value="all">All</option>
        <option value="cat">Cats</option>
        <option value="dog">Dogs</option>
        <option value="micropig">Micropigs</option>
      </select>

      <button className="ui primary button" onClick={onFindPetsClick}>
        Find pets
      </button>
    </div>
  );
}

export default Filters;