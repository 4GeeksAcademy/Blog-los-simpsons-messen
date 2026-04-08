import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import "./Detail.css";

export const Detail = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const { store, dispatch } = useGlobalReducer();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  const isFav = store.favorites.some(
    (f) => f.id === parseInt(id) && f.type === type
  );

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const resp = await fetch(
          `https://thesimpsonsapi.com/api/${type}s/${id}`
        );
        const data = await resp.json();
        setItem(data);
      } catch (err) {
        console.error("Error fetching detail:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [type, id]);

  const toggleFav = () => {
    dispatch({
      type: "toggle_favorite",
      payload: {
        id: parseInt(id),
        type,
        name: item?.name || item?.title,
        subtitle: item?.occupation || item?.type || `Season ${item?.season}`,
        image: `https://cdn.thesimpsonsapi.com/500/${type}/${id}.webp`,
      },
    });
  };

  if (loading) return <div className="detail-loading">Loading...</div>;
  if (!item) return <div className="detail-loading">Not found.</div>;

  const name = item.name || item.title;
  const image = `https://cdn.thesimpsonsapi.com/500/${type}/${id}.webp`;

  const fields = {
    character: [
      { label: "Occupation", value: item.occupation },
      { label: "Age", value: item.age },
      { label: "Gender", value: item.gender },
      { label: "Status", value: item.status },
      { label: "Birthdate", value: item.birthdate },
    ],
    episode: [
      { label: "Season", value: item.season },
      { label: "Episode", value: item.episode_number },
      { label: "Air Date", value: item.air_date },
      { label: "Synopsis", value: item.synopsis },
    ],
    location: [
      { label: "Type", value: item.type },
      { label: "Neighborhood", value: item.neighborhood },
      { label: "Address", value: item.address },
    ],
  };

  return (
    <div className="detail-wrapper">
      <div className="detail-wall">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>

      <div className="detail-floor">
        <div className="detail-card">
          <img
            className="detail-img"
            src={image}
            alt={name}
            onError={(e) => { e.target.style.display = "none"; }}
          />
          <div className="detail-info">
            <div className="detail-type-badge">{type}</div>
            <h1 className="detail-name">{name}</h1>

            <div className="detail-fields">
              {fields[type]?.map(
                (f) =>
                  f.value && (
                    <div key={f.label} className="detail-field">
                      <span className="field-label">{f.label}</span>
                      <span className="field-value">{f.value}</span>
                    </div>
                  )
              )}
            </div>

            {type === "character" && item.phrases?.length > 0 && (
              <div className="detail-phrases">
                <p className="phrases-title">Famous phrases</p>
                {item.phrases.slice(0, 3).map((p, i) => (
                  <p key={i} className="phrase">"{p}"</p>
                ))}
              </div>
            )}

            <button
              className={`detail-fav-btn ${isFav ? "saved" : ""}`}
              onClick={toggleFav}
            >
              {isFav ? "♥ Remove from favorites" : "♡ Add to favorites"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};