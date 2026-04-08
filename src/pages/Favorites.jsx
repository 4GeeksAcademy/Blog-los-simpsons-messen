import React from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import "./Favorites.css";

export const Favorites = () => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();

  const removeFav = (fav) => {
    dispatch({ type: "toggle_favorite", payload: fav });
  };

  return (
    <div className="fav-wrapper">
      <div className="fav-wall">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <h1 className="fav-title">My Favorites</h1>
      </div>

      <div className="fav-floor">
        {store.favorites.length === 0 && (
          <p className="fav-empty">No favorites yet. Go explore Springfield!</p>
        )}

        <div className="fav-grid">
          {store.favorites.map((fav) => (
            <div key={`${fav.type}-${fav.id}`} className="fav-card">
              <img
                className="fav-img"
                src={fav.image}
                alt={fav.name}
                onError={(e) => { e.target.style.display = "none"; }}
              />
              <div className="fav-body">
                <span className="fav-type-badge">{fav.type}</span>
                <p className="fav-name">{fav.name}</p>
                <p className="fav-sub">{fav.subtitle}</p>
                <div className="fav-actions">
                  <button
                    className="btn-detail"
                    onClick={() => navigate(`/detail/${fav.type}/${fav.id}`)}
                  >
                    Details
                  </button>
                  <button
                    className="btn-remove"
                    onClick={() => removeFav(fav)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};