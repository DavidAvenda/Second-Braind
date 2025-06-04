import React from "react";
import { useNavigate } from "react-router-dom";
import "./Button.scss";

type ButtonProps = {
  children?: React.ReactNode;
  style?: React.CSSProperties;
  to?: string; 
  type?: "button" | "submit" | "reset";
};

export default function Button({ children, style, to, type}: ButtonProps) {
  const navigate = useNavigate();

  const handleNavigation = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); 
    if (to){
    navigate(to); 
  }};

  return (
    <button 
      className="button" 
      style={style} 
      type={type}
      onClick={handleNavigation}
    >
      {children}
    </button>
  );
}
