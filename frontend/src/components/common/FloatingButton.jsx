import React from "react";

const FloatingButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="btn btn-success rounded-circle shadow-lg position-fixed d-flex align-items-center justify-content-center"
      style={{
        bottom: "30px",
        right: "30px",
        width: "60px",
        height: "60px",
        fontSize: "28px",
        zIndex: 1050,
      }}
    >
      +
    </button>
  );
};

export default FloatingButton;
