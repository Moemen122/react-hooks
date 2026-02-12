import React from "react";
import "./Filter.css";

const Filter = ({
  titleFilter,
  setTitleFilter,
  ratingFilter,
  setRatingFilter,
}) => {
  return (
    <div className="filter-container">
      <input
        type="text"
        placeholder="Search by title..."
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
        className="filter-input"
      />
      <input
        type="number"
        placeholder="Min rating (0-10)"
        min="0"
        max="10"
        value={ratingFilter}
        onChange={(e) => setRatingFilter(e.target.value)}
        className="filter-input"
      />
    </div>
  );
};

export default Filter;
