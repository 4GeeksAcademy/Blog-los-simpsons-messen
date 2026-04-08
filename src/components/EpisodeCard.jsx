import React from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import "./SimpsonsCard.css";

const EpisodeCard = ({ episode }) => {
  const navigate = useNavigate();
  const { store, dispatch } = useGlobalReducer();

  const isFav = store.favorites.some(
    (f) => f.id === episode.id && f.type === "episode"
  );

  const toggleFav = () => {
    dispatch({
      type: "toggle_favorite",
      payload: {
        id: episode.id,
        type: "episode",
        name: episode.title,
        subtitle: `Season ${episode.season} · Ep ${episode.episode_number}`,
        image: `https://cdn.thesimpsonsapi.com/500/episode/${episode.id}.webp`,
      },
    });
  };

  return (
    <div className="simpsons-card">
      <img
        className="card-img"
        src={`https://cdn.thesimpsonsapi.com/500/episode/${episode.id}.webp`}
        alt={episode.title}
        onError={(e) => { e.target.style.background = "#e8d5a3"; e.target.src = ""; }}
      />
      <div className="card-body">
        <div className="card-name">{episode.title}</div>
        <div className="card-sub">Season {episode.season} · Ep {episode.episode_number}</div>
        <div className="card-status">
          <span className="status-badge alive">{episode.air_date || "N/A"}</span>
        </div>
        <div className="card-actions">
          <button
            className="btn-detail"
            onClick={() => navigate(`/detail/episode/${episode.id}`)}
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

export default EpisodeCard;