import "./Home.css";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { useEffect, useState, useRef } from "react";

export default function Home() {
  const navigate = useNavigate();
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const imgRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      
      if (currentScrollY > 100) {
        setShowScrollIndicator(false);
      }
      
      // Parallax effect for background image
      if (imgRef.current) {
        const speed = 0.5;
        const yPos = -(currentScrollY * speed);
        imgRef.current.style.transform = `translateY(${yPos}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Indicator */}
      {showScrollIndicator && (
        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span>SCROLL DOWN TO START THE JOURNEY</span>
          <div className="scroll-arrow">↓</div>
        </motion.div>
      )}

      {/* ================= HERO ================= */}
      <section className="hero">

        <motion.img
          ref={imgRef}
          src="/window.jpg"
          className="parallax"
          initial={{ scale: 1.3 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        />


        <div className="overlay" />

        <motion.h1
          className="left"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          We are movement
        </motion.h1>

        <motion.button
          className="btn"
          onClick={() => navigate("/booking")}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          Book the Flight ✈
        </motion.button>

        <motion.h1
          className="right"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          We are distinction
        </motion.h1>
      </section>

      {/* ================= SECTION 1 ================= */}
      <ScrollReveal>
        <section className="section" style={{ backgroundImage: 'url(/pexels-andromeda99-19331892.jpg)' }}>
          <h2>Luxury Fleet</h2>
          <p>World-class aircraft engineered for comfort and performance. Experience unparalleled luxury with our state-of-the-art fleet.</p>
          <div className="features">
            <div className="feature">Private Jets</div>
            <div className="feature">Helicopters</div>
            <div className="feature">Turbo Props</div>
          </div>
        </section>
      </ScrollReveal>

      {/* ================= SECTION 2 ================= */}
      <ScrollReveal delay={0.2}>
        <section className="section" style={{ backgroundImage: 'url(/pexels-kursat-kuzu-42706530-13786294.jpg)' }}>
          <h2>Personal Concierge</h2>
          <p>Dedicated 24/7 support for all your travel needs. From ground transportation to exclusive dining reservations.</p>
          <div className="features">
            <div className="feature">24/7 Support</div>
            <div className="feature">VIP Services</div>
            <div className="feature">Custom Itineraries</div>
          </div>
        </section>
      </ScrollReveal>

      {/* ================= SECTION 3 ================= */}
      <ScrollReveal delay={0.3}>
        <section className="section dark" style={{ backgroundImage: 'url(/pexels-earth-photart-2149767641-33267365.jpg)' }}>
          <h2>Global Reach</h2>
          <p>Fly anywhere. Anytime. Access to over 5,000 airports worldwide with seamless international travel.</p>
          <div className="features">
            <div className="feature">5,000+ Airports</div>
            <div className="feature">Global Network</div>
            <div className="feature">International Flights</div>
          </div>
          <motion.video
            className="section-video"
            autoPlay
            loop
            muted
            playsInline
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
          >
            <source src="/global.mp4" type="video/mp4" />
          </motion.video>
        </section>
      </ScrollReveal>
    </>
  );
}
