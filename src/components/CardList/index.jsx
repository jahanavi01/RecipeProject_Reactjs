import { useState, useEffect } from "react";
import BeatLoader from "react-spinners/BeatLoader";
import RecipeItems from "../RecipeItems";
import "./index.css";
const apiUrl = "https://dummyjson.com/recipes";
const CardList = ({ searchInput, isMealType }) => {
  const [recipeList, setRecipeList] = useState([]);
  const [isLoading, setLoader] = useState(true);
  useEffect(() => {
    const getRecipes = async () => {
      const response = await fetch(apiUrl);
      const data = await response.json();
      const formattedData = data.recipes.map((each) => ({
        id: each.id,
        name: each.name,
        image: each.image,
        mealType: each.mealType,
        ingredients: each.ingredients,
        instructions: each.instructions,
      }));
      setRecipeList(formattedData);
      setLoader(false);
    };
    getRecipes();
  }, []);
  const filterRecipes = recipeList.filter((each) => {
    const searchBar = each.name
      .toLowerCase()
      .includes(searchInput.toLowerCase());

    const mealTypeMatch =
      isMealType === "all"
        ? true
        : isMealType === "other"
          ? !each.mealType.some(
              (type) =>
                type.toLowerCase() === "lunch" ||
                type.toLowerCase() === "dinner",
            )
          : each.mealType.some(
              (type) => type.toLowerCase() === isMealType.toLowerCase(),
            );
    return searchBar && mealTypeMatch;
  });
  //   console.log(recipeList)
  const renderLoader = () => {
    return <div>loading....</div>;
  };
  const renderFetchedData = () => {
    return (
      <ul className="recipes-list">
        {filterRecipes.map((recipes) => (
          <RecipeItems recipes={recipes} key={recipes.id} />
        ))}
      </ul>
    );
  };
  return (
    <div className="recipes-list-container">
      {isLoading ? renderLoader() : renderFetchedData()}
    </div>
  );
};
export default CardList;
