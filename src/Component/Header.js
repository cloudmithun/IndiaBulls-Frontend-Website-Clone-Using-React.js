import React from "react";
import { NavLink} from "react-router-dom";
import { useState } from "react";
import Realstate from "../Pages/Realst";
import OtherBusiness from "../Pages/buisnes";
import Investor from "../Pages/invest";
import Mores from "../Pages/More";
import { FaBars, FaTimes } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";




function Header(){
  const [showPanel, setShowPanel] = useState(false);
  const [showBusiness, setShowBusiness] = useState(false);
  const [showInvester, setshowInvester] = useState(false);
  const [showMore, setshowMore] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  

    return(
        <header className="hdr_menu">
          <div className="head_menu">
            <div>
              
            </div>
            <button
              className="hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}>
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
            <div className={`head ${menuOpen ? "mobile-open" : ""}`}>
                <ul>
                    <li><NavLink className="nav-link" to="/aboutknow">ABOUT</NavLink></li>
                    <li><NavLink className="nav-link" to="approch">APPROACH</NavLink></li>
                    <li><button className="nav-link kamel" onClick={() => setShowPanel(!showPanel)}>REAL STATE</button></li>
                    <li  onMouseEnter={() => setShowBusiness(true)}
                          onMouseLeave={() => setShowBusiness(false)} >
                          <button className="nav-link buisness_btn" >OTHER BUSINESSES</button>
                          <OtherBusiness show={showBusiness} />
                          <FaPlus className="plus_icn_two" onClick={() => setShowBusiness(!showBusiness)}/>
                    </li>
                    <li className="investor_parent"
                          onMouseEnter={() => setshowInvester(true)}
                          onMouseLeave={() => setshowInvester(false)} >
                          <button className="nav-link invester_dtn" >INVESTER</button>
                          <Investor show={showInvester} />
                          <FaPlus className="plus_icn_one" onClick={() => setshowInvester(!showInvester)}/>
                    </li>
                    <li  onMouseEnter={() => setshowMore(true)}
                          onMouseLeave={() => setshowMore(false)} >
                          <button className="nav-link more_btn" >MORE</button>
                          <Mores show={showMore} />
                          <FaPlus className="plus_icn_two" onClick={() => setshowMore(!showMore)}/>
                    </li>
                    <li><NavLink className="nav-link" to="contact">CONTACT</NavLink></li>
                </ul>
            </div>
          </div>    
        <Realstate open={showPanel} onClose={() => setShowPanel(false)} />

        </header>
    );
};

export default Header;