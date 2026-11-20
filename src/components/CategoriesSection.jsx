import { useState, useEffect } from "react";
import "./CategoriesSection.css";

function CategoriesSection() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("/categories.json")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <section className="categories-section" id="categories">
      <div className="container">
        <div className="row">
          {categories.map((item) => (
            <div key={item.id} className="col-12 col-md-6 col-lg-4 mb-4">
              <div className="category-box">
                <h3 className="category-title">{item.title}</h3>
                <p className="category-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoriesSection;
