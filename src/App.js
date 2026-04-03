import React, { Suspense, lazy } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const Hero = lazy(() => import("./components/Hero"));
const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Contact = lazy(() => import("./components/Contact"));

function App() {
  return (
    <>
      <Navbar />

      <Suspense fallback={<div className="text-center p-5">Loading...</div>}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </Suspense>

      <Footer />
    </>
  );
}

export default App;