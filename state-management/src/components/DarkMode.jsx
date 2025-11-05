import React, { useState } from "react";

const DarkMode = () => {
  const [dark, setDark] = useState(false);

  function handleDark () {
    setDark(prev => !prev)
  };
  return (
    <div
      className={dark ? `w-full h-screen bg-black` : `w-full h-screen bg-white`}
    >
      <button onClick={handleDark} className="p-4 bg-amber-300">
        click
      </button>
    </div>
  );
};

export default DarkMode;
