import React from "react";
import { motion } from "framer-motion";
import "../App.css";

export default function ArrayContainer({ array, compare, sortedIndices }) {
  return (
    <div className="bars-container">
      {array.map((value, idx) => {
        let color = "teal";
        if (compare.includes(idx)) color = "red";
        else if (sortedIndices.includes(idx)) color = "green";
        return (
          <motion.div
            key={idx}
            className="bar"
            style={{ height: `${value * 3}px`, backgroundColor: color }}
            animate={{ height: `${value * 3}px`, backgroundColor: color }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            whileHover={{ scale: 1.05 }}
          />
        );
      })}
    </div>
  );
}
