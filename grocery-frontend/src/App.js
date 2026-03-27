import React, { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import { productAPI } from "./services/api";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAllProducts();
      setProducts(response.data.data.content || response.data.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleAddProduct = async (product) => {
    try {
      await productAPI.addProduct(product);
      fetchProducts();
      setEditingProduct(null);
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  const handleUpdateProduct = async (product) => {
    try {
      await productAPI.updateProduct(editingProduct.id, product);
      fetchProducts();
      setEditingProduct(null);
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await productAPI.deleteProduct(id);
        fetchProducts();
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };

  const handleSearch = async (term) => {
    setSearchTerm(term);
    if (term) {
      try {
        const response = await productAPI.searchProducts(term);
        setProducts(response.data.data);
      } catch (error) {
        console.error("Error searching products:", error);
      }
    } else {
      fetchProducts();
    }
  };

  const handleCategoryFilter = async (category) => {
    setSelectedCategory(category);
    if (category) {
      try {
        const response = await productAPI.getProductsByCategory(category);
        setProducts(response.data.data);
      } catch (error) {
        console.error("Error filtering by category:", error);
      }
    } else {
      fetchProducts();
    }
  };

  return (
    <div className="App">
      <header className="header">
        <h1>🛍️ Product Catalog Admin Dashboard</h1>
      </header>

      <div className="container">
        <div className="controls">
          <SearchBar onSearch={handleSearch} />
          <CategoryFilter onFilter={handleCategoryFilter} />
          <button onClick={() => setEditingProduct({})} className="add-btn">Add New Product</button>
        </div>

        {editingProduct !== null && (
          <ProductForm
            product={editingProduct}
            onSubmit={editingProduct.id ? handleUpdateProduct : handleAddProduct}
            onCancel={() => setEditingProduct(null)}
          />
        )}

        <ProductList
          products={products}
          onEdit={setEditingProduct}
          onDelete={handleDeleteProduct}
        />
      </div>
    </div>
  );
}

export default App;