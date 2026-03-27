import React from "react";
import "./ProductList.css";

function ProductList({ products, onEdit, onDelete }) {
  return (
    <div className="container">
      <div className="product-grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <h3>{p.name}</h3>
            <p className="price">₹{p.price}</p>
            <p>Stock: {p.stock}</p>
            <p>{p.category}</p>
            {p.imageUrl && <img src={p.imageUrl} alt={p.name} className="product-image" />}

            {p.stock === 0 && <p className="out">Out of Stock</p>}

            <div className="card-actions">
              <button onClick={() => onEdit(p)} className="edit-btn">Edit</button>
              <button onClick={() => onDelete(p.id)} className="delete-btn">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;