import React from "react";

interface IconButtonProps {
  icon: React.ReactNode;
  onClick?: () => void;
}

const IconButton: React.FC<IconButtonProps> = ({ icon, onClick }) => {
  return (
    <button className="icon-button" onClick={onClick}>
      <span className="icon">{icon}</span>
    </button>
  );
};

export default IconButton;
