
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Components/Home";
import Contact from "./Components/ContactUs";
import About from "./Components/AboutUs";
import './App.css';

function App() {
  return (
    <>
      <Home />
      <About />
      
      <h1 className="text-transform: none;"></h1>
      
      
      {/* <BrowserRouter>
        <Routes>
          <Route path="/Home" element={<Home />} />
          <Route path="/AboutUs" element={<About />} />
          <Route path="/ContactUs" element={<Contact />} />

        </Routes>
      </BrowserRouter>
       */}
    </>
  );

}
export default App;
