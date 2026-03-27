import React from "react";
import "./CategoryFilter.css";

function CategoryFilter({ onFilter }) {

  const categories = ["Dairy", "Fruits", "Vegetables", "Bakery", "Beverages"];

  return (
    <div className="category-filter">
      <button onClick={() => onFilter("")} className="category-btn active">All</button>
      {categories.map(category => (
        <button
          key={category}
          onClick={() => onFilter(category)}
          className="category-btn"
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;