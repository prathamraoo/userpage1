import "./Home.css";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="hero">

      {/* 🎬 Background Video */}
   <video
  className="hero-video"
  autoPlay
  loop
  muted
  playsInline
>
  <source src="/hero.mp4" type="video/mp4" />
</video>



      {/* Dark overlay for readability */}
      <div className="overlay" />

      {/* LEFT TEXT */}
      <motion.div
        className="left"
        initial={{ x: -120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1>
          We are <br /> movement
        </h1>
        <p>Your freedom to enjoy life</p>
      </motion.div>

      {/* CENTER BUTTON */}
      <motion.button
        className="btn"
        onClick={() => navigate("/booking")}
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Book the Flight ✈
      </motion.button>

      {/* RIGHT TEXT */}
      <motion.div
        className="right"
        initial={{ x: 120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1>
          We are <br /> distinction
        </h1>
      </motion.div>

    </section>
  );
}
