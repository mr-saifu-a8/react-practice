import React, { useEffect, useState } from "react";

const DarkMode = () => {
  const [Dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme")
    return saved === "dark"
})

  useEffect(() => {
    localStorage.setItem("theme", Dark ? "dark" : "light")
  }, [Dark])
  function handleDark() {
    setDark(prev => !prev)
  }
  return (
    <div className={`w-full h-screen flex transition-all duration-500 items-center justify-center ${Dark ? "bg-black" : "bg-white"}`}>
      <button onClick={handleDark} className="p-4 font-bold text-xl rounded-sm bg-amber-300">
        {Dark ? "Dark" : "Light"}
      </button>
    </div>
  );
};

export default DarkMode;
