import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";


function Layout
() {
    return (
      
      <div className="overflow-x-hidden">
       <Navbar/>
       <Outlet/>
        <Footer/>

      </div>
  
      
    );
  }
  
  export default Layout
  ;