import React from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import "./Navbar.css";

export const Navbar = () => {
  const navigate = useNavigate();
  const { store } = useGlobalReducer();

  return (
    <nav className="simpsons-nav">
      <div className="nav-logo" onClick={() => navigate("/")}>
        The Simpsons <span>Universe</span>
      </div>
      <div className="nav-links">
        <button className="nav-link" onClick={() => navigate("/")}>
          Characters
        </button>
        <button className="nav-link" onClick={() => navigate("/?tab=episodes")}>
          Episodes
        </button>
        <button className="nav-link" onClick={() => navigate("/?tab=locations")}>
          Locations
        </button>
        <button className="fav-btn" onClick={() => navigate("/favorites")}>
          Favorites
          <div className="fav-badge">{store.favorites.length}</div>
        </button>
      </div>
    </nav>
  );
};