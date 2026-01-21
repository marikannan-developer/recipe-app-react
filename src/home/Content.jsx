import React, { useEffect, useState } from "react";
import "./Content.css";
import { useNavigate } from "react-router-dom";

const Content = ({ search }) => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://api-recipe.vercel.app/recipes", { method: "GET" })
      .then((response) => {
        return response.json();
      })
      .then((datas) => {
        setData(datas);
      });
  }, []);

  return (
    <>
      <h1>Check Out these Recipes</h1>

      <div className="filter-bar">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          <option value="All">All</option>
          <option value="Veg">Veg</option>
          <option value="Non Veg">Non Veg</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <div className="card">
        {data
          .filter((items) => {
            if (filter === "All") return true;
            if (filter === "Veg") return items.isVeg === true;
            if (filter === "Non Veg") return items.isVeg === false;
            return items.level === filter;
          })
          .map((items) => (
            <div
              key={items.id}
              onClick={() => navigate(`/recipe/${items.id}`)}
              style={{ cursor: "pointer" }}
            >
              <p className="title">{items.title}</p>
              <p className="level">{items.level}</p>
              <p className="time">{items.time}</p>
              <p className={`type ${items.isVeg ? "veg" : "nonveg"}`}>
                {items.isVeg ? "Veg" : "Non Veg"}
              </p>

              <img src={items.image} alt="Food" className="image" />
            </div>
          ))}
      </div>
    </>
  );
};

export default Content;
