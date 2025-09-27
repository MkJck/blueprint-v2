import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import { SpaceCard } from "../components/SpaceCard";
import "./Home.css";

interface Space {
  id: number;
  name: string;
  completion_percentage: number;
}

export const Home: React.FC = () => {
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // вот здесь мы "дергаем" ручку на бэке
    console.log("Making API request to:", api.defaults.baseURL + "/spaces/");
    api.get<Space[]>("/spaces/")   // → GET /api/spaces/ на Django
      .then(res => {
        console.log("API response:", res.data);
        setSpaces(res.data);
      })
      .catch(err => {
        console.error("API error:", err);
        console.error("Error details:", err.response?.data);
        console.error("Error status:", err.response?.status);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      <h1 className="home__title">Spaces</h1>
      {loading ? (
        <div className="home__loading">Loading...</div>
      ) : spaces.length === 0 ? (
        <div className="home__empty">No spaces found</div>
      ) : (
        <div className="home__spaces">
          {spaces.map(space => (
            <SpaceCard key={space.id} space={space} />
          ))}
        </div>
      )}
    </div>
  );
};