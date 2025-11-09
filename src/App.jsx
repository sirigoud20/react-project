import { BrowserRouter } from "react-router-dom";
import Landing from "./Landing";
import About from "./About";
import Services1 from "./Services1";
import Projects from "./Projects";
import ContactUs from "./ContactUs";
import Footer from "./Footer";
import "./App.css";
import Navbar1 from "./Navbar1";

function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          position: "relative",
          width: "100vw",
          height: "100vh",
          background: "#19191B",
          overflowX: "hidden",
          overflowY: "auto",
        }}
        className="full-container"
      >
        <Navbar1 />
        <Landing />
        <About />
        <Services1 />
        <Projects />
        <ContactUs />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

