import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { fetchCharacters, fetchEpisodes, fetchLocations } from "../store";
import CharacterCard from "../components/CharacterCard";
import EpisodeCard from "../components/EpisodeCard";
import LocationCard from "../components/LocationCard";
import "./Home.css";

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();
  const [searchParams, setSearchParams] = useSearchParams();
  const [page, setPage] = useState(1);

  const tab = searchParams.get("tab") || "characters";

  useEffect(() => {
    setPage(1);
    if (tab === "characters") fetchCharacters(dispatch, 1);
    if (tab === "episodes") fetchEpisodes(dispatch, 1);
    if (tab === "locations") fetchLocations(dispatch, 1);
  }, [tab]);

  useEffect(() => {
    if (tab === "characters") fetchCharacters(dispatch, page);
    if (tab === "episodes") fetchEpisodes(dispatch, page);
    if (tab === "locations") fetchLocations(dispatch, page);
  }, [page]);

  const handleTab = (t) => {
    setSearchParams({ tab: t });
  };

  const items =
    tab === "characters"
      ? store.characters
      : tab === "episodes"
      ? store.episodes
      : store.locations;

  return (
    <div className="home-wrapper">
      <div className="home-wall">
        <div className="tab-bar">
          <button
            className={`tab-btn ${tab === "characters" ? "active" : ""}`}
            onClick={() => handleTab("characters")}
          >
            Characters
          </button>
          <button
            className={`tab-btn ${tab === "episodes" ? "active" : ""}`}
            onClick={() => handleTab("episodes")}
          >
            Episodes
          </button>
          <button
            className={`tab-btn ${tab === "locations" ? "active" : ""}`}
            onClick={() => handleTab("locations")}
          >
            Locations
          </button>
        </div>
      </div>

      <div className="home-floor">
        {store.loading && <p className="loading-text">Loading...</p>}

        {!store.loading && (
          <div className="cards-grid">
            {tab === "characters" &&
              store.characters.map((c) => (
                <CharacterCard key={c.id} character={c} />
              ))}
            {tab === "episodes" &&
              store.episodes.map((e) => (
                <EpisodeCard key={e.id} episode={e} />
              ))}
            {tab === "locations" &&
              store.locations.map((l) => (
                <LocationCard key={l.id} location={l} />
              ))}
          </div>
        )}

        <div className="pagination">
          <button
            className="page-btn"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            ← Prev
          </button>
          <span className="page-num">Page {page}</span>
          <button
            className="page-btn"
            onClick={() => setPage((p) => p + 1)}
            disabled={items.length < 20}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};