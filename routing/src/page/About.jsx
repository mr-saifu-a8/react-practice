import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const About = () => {
  const name = ["Saif", "Sameer", "Suhaib"];

  return (
    <div>
      <div className="flex justify-center bg-zinc-300 h-10 items-center">
        <nav className="flex gap-5">
          {name.map((index) => (
            <NavLink
              key={index}
              to={`/about/${index.toLowerCase()}`}
              className={({ isActive }) =>
                `transition hover:text-blue-400 ${
                  isActive ? "text-blue-600 font-bold" : "text-zinc-600"
                }`
              }
            >
              {index}
            </NavLink>
          ))}
        </nav>
      </div>
      <br />  
          <Outlet />
    </div>
  );
};

export default About;
