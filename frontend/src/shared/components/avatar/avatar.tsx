import React from "react";

interface AvatarProps {
  file?: File;
  alt?: string;
}

const Avatar: React.FC<AvatarProps> = ({ file, alt }) => {
  return file ? (
    <img
      className="avatar"
      src={URL.createObjectURL(file)}
      alt={alt || "Avatar"}
    />
  ) : (
    <div className="avatar">{alt ? alt.charAt(0).toUpperCase() : "A"}</div>
  );
};

export default Avatar;
