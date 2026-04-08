import React from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import "./SimpsonsCard.css";

const LocationCard = ({ location }) => {
  const navigate = useNavigate();
  const { store, dispatch } = useGlobalReducer();

  const isFav = store.favorites.some(
    (f) => f.id === location.id && f.type === "location"
  );

  const toggleFav = () => {
    dispatch({
      type: "toggle_favorite",
      payload: {
        id: location.id,
        type: "location",
        name: location.name,
        subtitle: location.type || "Location",
        image: `https://cdn.thesimpsonsapi.com/500/location/${location.id}.webp`,
      },
    });
  };

  return (
    <div className="simpsons-card">
      <img
        className="card-img"
        src={`https://cdn.thesimpsonsapi.com/500/location/${location.id}.webp`}
        alt={location.name}
        onError={(e) => { e.target.style.background = "#e8d5a3"; e.target.src = ""; }}
      />
      <div className="card-body">
        <div className="card-name">{location.name}</div>
        <div className="card-sub">{location.type || "Springfield"}</div>
        <div className="card-status">
          <span className="status-badge alive">{location.neighborhood || "Springfield"}</span>
        </div>
        <div className="card-actions">
          <button
            className="btn-detail"
            onClick={() => navigate(`/detail/location/${location.id}`)}
          >
            Details
          </button>
          <button
            className={`btn-fav ${isFav ? "saved" : ""}`}
            onClick={toggleFav}
          >
            {isFav ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationCard;