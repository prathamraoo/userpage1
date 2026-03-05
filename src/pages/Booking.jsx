import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Booking.css";

export default function Booking() {
  const [data, setData] = useState({
    from: "",
    to: "",
    date: ""
  });
  
  const navigate = useNavigate();
  
  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      navigate("/login");
    }
  }, [navigate]);

  const handleSubmit = () => {
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
    // token available if login stored one
    if (currentUser.token) {
      console.log("Booking with token", currentUser.token);
    }

    bookings.push({
      ...data,
      user: currentUser.username,
      token: currentUser.token,
      timestamp: new Date().toISOString()
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));
    alert("Flight booked successfully!");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div className="page">
      <div className="booking-header">
        <h1>Book Flight</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>

      <input onChange={e=>setData({...data, from:e.target.value})} placeholder="From"/>
      <input onChange={e=>setData({...data, to:e.target.value})} placeholder="To"/>
      <input type="date" onChange={e=>setData({...data, date:e.target.value})}/>

      <button onClick={handleSubmit}>Confirm Booking</button>
    </div>
  );
}
