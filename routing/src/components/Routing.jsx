import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../page/Home";
import Projects from "./../page/Projects";
import About from "./../page/About";
import UserDetails from "./UserDetails";

const Routing = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />}>
          <Route path="/about/:name" element={<UserDetails />} />
        </Route>
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </div>
  );
};

export default Routing;
