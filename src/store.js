const BASE_URL = "https://thesimpsonsapi.com/api";

export const initialStore = () => {
  return {
    characters: [],
    episodes: [],
    locations: [],
    favorites: [],
    loading: false,
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_loading":
      return { ...store, loading: action.payload };
    case "set_characters":
      return { ...store, characters: action.payload };
    case "set_episodes":
      return { ...store, episodes: action.payload };
    case "set_locations":
      return { ...store, locations: action.payload };
    case "toggle_favorite":
      const exists = store.favorites.find(
        (f) => f.id === action.payload.id && f.type === action.payload.type
      );
      return {
        ...store,
        favorites: exists
          ? store.favorites.filter(
              (f) => !(f.id === action.payload.id && f.type === action.payload.type)
            )
          : [...store.favorites, action.payload],
      };
    default:
      throw Error("Unknown action: " + action.type);
  }
}

export const fetchCharacters = async (dispatch, page = 1) => {
  dispatch({ type: "set_loading", payload: true });
  try {
    const resp = await fetch(`${BASE_URL}/characters?page=${page}`);
    const data = await resp.json();
    dispatch({ type: "set_characters", payload: data.results || [] });
  } catch (err) {
    console.error("Error fetching characters:", err);
  } finally {
    dispatch({ type: "set_loading", payload: false });
  }
};

export const fetchEpisodes = async (dispatch, page = 1) => {
  dispatch({ type: "set_loading", payload: true });
  try {
    const resp = await fetch(`${BASE_URL}/episodes?page=${page}`);
    const data = await resp.json();
    dispatch({ type: "set_episodes", payload: data.results || [] });
  } catch (err) {
    console.error("Error fetching episodes:", err);
  } finally {
    dispatch({ type: "set_loading", payload: false });
  }
};

export const fetchLocations = async (dispatch, page = 1) => {
  dispatch({ type: "set_loading", payload: true });
  try {
    const resp = await fetch(`${BASE_URL}/locations?page=${page}`);
    const data = await resp.json();
    dispatch({ type: "set_locations", payload: data.results || [] });
  } catch (err) {
    console.error("Error fetching locations:", err);
  } finally {
    dispatch({ type: "set_loading", payload: false });
  }
};