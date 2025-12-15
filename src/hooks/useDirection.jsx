import { useState, useEffect } from "react";

export default function useDirection() {
  const [direction, setDirection] = useState(
    localStorage.getItem("direction") || "ltr"
  );

  useEffect(() => {
    document.documentElement.setAttribute("dir", direction);
    localStorage.setItem("direction", direction);
  }, [direction]);

  const toggleDirection = () => {
    setDirection((prev) => (prev === "ltr" ? "rtl" : "ltr"));
  };

  return { direction, toggleDirection };
}
