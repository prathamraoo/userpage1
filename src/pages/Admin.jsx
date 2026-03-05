import "./Admin.css";

export default function Admin() {
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

  return (
    <div className="page">
      <h1>Admin Dashboard</h1>
      
      <button className="logout-btn" onClick={() => localStorage.removeItem("admin")}>
        Logout
      </button>

      {bookings.map((b, i) => (
        <div key={i}>
          {b.from} → {b.to} | {b.date}
        </div>
      ))}
    </div>
  );
}
