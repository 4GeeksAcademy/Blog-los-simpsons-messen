import React from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import "./SimpsonsCard.css";

const CharacterCard = ({ character }) => {
  const navigate = useNavigate();
  const { store, dispatch } = useGlobalReducer();

  const isFav = store.favorites.some(
    (f) => f.id === character.id && f.type === "character"
  );

  const toggleFav = () => {
    dispatch({
      type: "toggle_favorite",
      payload: {
        id: character.id,
        type: "character",
        name: character.name,
        subtitle: character.occupation || "Unknown",
        image: `https://cdn.thesimpsonsapi.com/500/character/${character.id}.webp`,
      },
    });
  };

  return (
    <div className="simpsons-card">
      <img
        className="card-img"
        src={`https://cdn.thesimpsonsapi.com/500/character/${character.id}.webp`}
        alt={character.name}
        onError={(e) => { e.target.style.background = "#e8d5a3"; e.target.src = ""; }}
      />
      <div className="card-body">
        <div className="card-name">{character.name}</div>
        <div className="card-sub">{character.occupation || "Unknown"}</div>
        <div className="card-status">
          <span className={`status-badge ${character.status?.toLowerCase()}`}>
            {character.status || "Unknown"}
          </span>
        </div>
        <div className="card-actions">
          <button
            className="btn-detail"
            onClick={() => navigate(`/detail/character/${character.id}`)}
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

export default CharacterCard;