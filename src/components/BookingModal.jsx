import { motion, AnimatePresence } from "framer-motion";
import "./BookingModal.css";

export default function BookingModal({ open, setOpen }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-bg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="modal"
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.7 }}
          >
            <h2>Book Flight</h2>
            <input placeholder="From" />
            <input placeholder="To" />
            <button onClick={() => setOpen(false)}>Confirm</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
