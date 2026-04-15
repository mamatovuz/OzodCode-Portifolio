import React from "react";
import { Route, Routes } from "react-router-dom";
import About from "./About/About.jsx";
import Contact from "./Contact/Contact.jsx";
import Home from "./Home/Home.jsx";
import Project from "./Projects/Porojects.jsx";
import Skills from "./Skills/Skills.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/projects" element={<Project />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default App;
