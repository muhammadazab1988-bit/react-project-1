import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import Mainheader from "./Mainheader";
import MainSection from "./MainSection";
import Section2 from "./Section2";
import Footer from "./Footer";

createRoot(document.getElementById("root")).render(
  <>
    <Mainheader />
    <MainSection />
    <Section2 />
    <Footer/>
  </>,
);
