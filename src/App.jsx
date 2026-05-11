import { useState } from "react";
import { Routes, Route, Link } from 'react-router-dom';
import "./App.css";
import Sale from "./pages/Sale.jsx";
import NewIn from "./pages/NewIn.jsx";
import ReadyToWear from "./pages/ReadyToWear.jsx";
import InstaKhaadi from "./pages/InstaKhaadi.jsx";
import Fabrics from "./pages/Fabrics.jsx";
import Fragrances from "./pages/Fragrances.jsx";
import NotFound from "./pages/NotFound.jsx";
import "./pages/style.css";
import image from "./pages/images/logo.svg"
import { FiSearch,FiHeart,FiUser,FiShoppingBag,} from 'react-icons/fi';


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <nav id="nav">
        <div>
          <Link to="/"><img src={image} alt="logo" /></Link>
              
        </div>
        <div>
            <ul id="links">
              <li><Link to="/">SALE</Link></li>
              <li><Link to="/new-in">NEW IN</Link></li>
              <li><Link to="/ready-to-wear">READY TO WEAR</Link></li>
              <li><Link to="/instakhaadi"><b>#INSTAKHAADI</b></Link></li>
              <li><Link to="/fabrics">FABRICS</Link></li>
              <li><Link to="/fragrances">FRAGRANCES</Link></li>
            </ul>
        </div>
    
    
        <div id="icon">
          <FiSearch size={20}/>
          <FiHeart size={20}/>
          <FiUser size={20}/>
          <FiShoppingBag size={20}/>
        </div>
      </nav>
      <hr />

    <div></div>
      {/* Define the routes */}
      <Routes>
        <Route path="/" element={<Sale />} />
        <Route path="/new-in" element={<NewIn />} />
        <Route path="/ready-to-wear" element={<ReadyToWear />} />
        <Route path="/instakhaadi" element={<InstaKhaadi />} />
        <Route path="/fabrics" element={<Fabrics />} />
        <Route path="/fragrances" element={<Fragrances />} />
        {/* Handle unmatched routes */}
       <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;