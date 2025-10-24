import React, { useState } from "react";
import Header from "./Components/Header";
import Categories from "./Components/Categories";
import NewsGrid from "./Components/NewsGrid";
import "./index.css";

function App() {
  const [category, setCategory] = useState("general");
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (term) => {
    setSearchTerm(term);
    // Clear category when searching
    setCategory("general");
  };

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    // Clear search when changing category
    setSearchTerm("");
  };

  

  return (
    <div className="App">
      <Header onSearch={handleSearch} />
      <Categories setCategory={handleCategoryChange} currentCategory={category} />
      <NewsGrid category={category} searchTerm={searchTerm} />
    </div>
  );
}

export default App;