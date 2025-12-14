import React from "react";
import "../App.css";

export default function AlgorithmModal({ isOpen, onClose, title, code }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        <pre className="code-block">{code}</pre>
        <button className="control-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
