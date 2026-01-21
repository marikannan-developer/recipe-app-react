import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Recipe.css";

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const Navigate = useNavigate();

  useEffect(() => {
    fetch("https://api-recipe.vercel.app/recipes")
      .then((res) => res.json())
      .then((data) => {
        const selected = data.find((item) => item.id === Number(id));
        setRecipe(selected);
      });
  }, [id]);

  if (!recipe) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h3 onClick={() => Navigate(-1)} className="back">
        Go Back
      </h3>
      <img
        src={recipe.image}
        alt="Food"
        style={{ width: "100%", borderRadius: "10px" }}
      />
      <h2 className="title">{recipe.title}</h2>
      <p className="level">Level: {recipe.level}</p>
      <p className="time">Time: {recipe.time}</p>
      <p className="veg-nonveg">{recipe.isVeg ? "Veg" : "Non Veg"}</p>

      <h3>Ingredients</h3>
      <div className="ingredients">
        {recipe.ingredients.map((item, index) => (
          <span key={index} className="ingredient-chip">
            {item}
          </span>
        ))}
      </div>

      <h3>Instructions</h3>
      <ol className="instructions">
        {recipe.instructions.map((items, index) => (
          <li key={index}>{items}</li>
        ))}
      </ol>
    </div>
  );
};

export default RecipeDetails;
