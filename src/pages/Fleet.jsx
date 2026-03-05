import { useEffect, useState } from "react";
// import axios from "axios";
import api from "../api";

export default function Fleet() {
  const [fleet, setFleet] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // use the shared axios instance; baseURL is configured in src/api.js
    api
      .get("/fleet")
      .then((res) => {
        setFleet(res.data);
      })
      .catch((err) => {
        console.error(err);
        setError(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ padding: 120 }}>Loading...</p>;
  if (error) return <p style={{ padding: 120, color: "red" }}>Failed to load fleet data</p>;

  return (
    <div style={{ padding: 120 }}>
      <h1>Our Fleet Page</h1>
      {fleet.length === 0 ? (
        <p>No fleet data available.</p>
      ) : (
        <ul>
          {fleet.map((item) => (
            <li key={item.id || item._id || item.name}>{JSON.stringify(item)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
