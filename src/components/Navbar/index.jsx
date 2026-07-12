import "./index.css";
const Navbar = (props) => {
  const { searchInput, setSearchInput, isMealType, setMealType } = props;
  return (
    <nav className="navbar">
      <div className="logo">🍽️ RecipeHub</div>

      <div className="nav-center">
        <input
          type="text"
          className="search-bar"
          placeholder="Search recipes..."
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />

        <div className="meal-filter">
          <span className="meal-label">Meal Type:</span>

          <select
            className="meal-dropdown"
            value={isMealType}
            onChange={(event) => setMealType(event.target.value)}
          >
            <option value="all">All</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <button className="add-btn">+ Add Recipe</button>
    </nav>
  );
};
export default Navbar;
