import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { NavigationBar } from "./Nav";
import Home from "./Home";
import { About } from "./About";
import { Education } from "./Education";
import { Skills } from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";
import Footer from "./Footer";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {" "}
    <NavigationBar />
    <Home />
    <About />
    <Education />
    <Skills />
    <Projects />
    <Contact />
    <Footer />
  </StrictMode>,
);
