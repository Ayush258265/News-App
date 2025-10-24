import React, { useState } from "react";

function Header({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  return (
    <header className="p-3 text-bg-dark sticky-top">
      <div className="container d-flex flex-wrap justify-content-between align-items-center">
        <h2 className="text-white m-0">
          <i className="bi bi-newspaper me-2"></i>
          Trending News
        </h2>

        <form className="d-flex" role="search" onSubmit={handleSearch}>
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search news..."
            aria-label="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ minWidth: '250px' }}
          />
          <button className="btn btn-outline-light" type="submit">
            <i className="bi bi-search"></i>
          </button>
        </form>
      </div>
    </header>
  );
}

export default Header;