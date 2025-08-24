import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";
import App from "../App";

function Markup() {
    return (
        <div>
            <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            {/* <Route index element={<Home />} /> */}
            {/* <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="gallery" element={<Gallery />} /> */}
            {/* <Route path="*" element={<Nopage />} /> */}
          </Route>
        </Routes>
      </BrowserRouter>

        </div>
    )  
}

export default  Markup
