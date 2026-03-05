import { Navigate } from "react-router-dom";

export default function UserLogin() {
  // legacy route kept for compatibility
  return <Navigate to="/login" replace />;
}
