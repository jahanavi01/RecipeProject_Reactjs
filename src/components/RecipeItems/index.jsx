import "./index.css";

const RecipeItems = (props) => {
  const { recipes } = props;
  const { name, image, mealType } = recipes;

  return (
    <li className="recipe-card">
      <img src={image} alt={name} className="recipe-image" />

      <div className="recipe-content">
        <h2 className="recipe-title">{name}</h2>

        <div className="meal-types-container">
          {mealType.map((type) => (
            <span className="recipe-type" key={type}>
              {type}
            </span>
          ))}
        </div>

        <button className="view-btn">View Recipe</button>
      </div>
    </li>
  );
};

export default RecipeItems;
