import { useState } from "react";
import CardList from "../CardList";
import Navbar from "../Navbar";
import "./index.css";
const Home = () => {
  const [searchInput, setSearchInput] = useState("");
  const [isMealType, setMealType] = useState("all");
  return (
    <div className="home-container">
      <Navbar
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        isMealType={isMealType}
        setMealType={setMealType}
      />
      <CardList searchInput={searchInput} isMealType={isMealType} />
    </div>
  );
};
export default Home;
