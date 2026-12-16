import React from "react";

interface TextFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  enabled?: boolean;
}

const TextField: React.FC<TextFieldProps> = ({
  value,
  onChange,
  placeholder = "Enter text here...",
  enabled = true,
}) => {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={enabled === false}
    />
  );
};

export default TextField;
