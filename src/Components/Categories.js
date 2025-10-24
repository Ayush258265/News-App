import React from "react";

function Categories({ setCategory, currentCategory }) {  
  const categories = [
    { name: "sports", label: "Sports", color: "primary" },
    { name: "general", label: "General", color: "success" },
    { name: "health", label: "Health", color: "danger" },
    { name: "technology", label: "Technology", color: "warning" },
    { name: "science", label: "Science", color: "info" },
    { name: "business", label: "Business", color: "dark" },
    { name: "entertainment", label: "Entertainment", color: "secondary" }
  ];

  return (
    <div className="container text-center my-4">
      <h4 className="mb-3">Choose category</h4>
      <div className="d-flex flex-wrap justify-content-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.name}
            className={`btn btn-${cat.color} ${currentCategory === cat.name ? 'active' : ''}`}
            onClick={() => setCategory(cat.name)} 
            style={{
              minWidth: '100px',
              transform: currentCategory === cat.name ? 'scale(1.05)' : 'scale(1)',
              transition: 'all 0.2s ease'
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Categories;  // ✅ Fixed: Capital 'C'