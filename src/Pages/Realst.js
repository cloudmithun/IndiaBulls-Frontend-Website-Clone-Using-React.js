import React from "react";
import { IoClose } from "react-icons/io5";


function Realstate({ open, onClose }){
    return(
        <div className="aproch_panel">
            <div className={`panel ${open ? "open" : ""}`}>
                <button className="close_btn" onClick={onClose}> <IoClose /></button>
                <h3>+ INDIA</h3>
                <p>.RESIDENTIAL</p>
                <ul className="real_line">
                    <li>INDIABULLS ESTATE & CLUB, GURUGRAM</li>
                    <li>INDIABULLS HIGHEST, GURUGRAM</li>
                    <li>INDIABULLS GREEN AVENUE, KHARKHODA</li>
                    <li>INDIABULLS SEC 104, GURUGRAM</li>
                    <li>INDIABULLS SEC 105. GURUGRAM</li>
                    <li>INDIABULLS LUDHIANA</li>
                </ul>
                <p>.COMMERCIAL</p>
                <ul className="real_line">
                    <li>INDIABULLS TOWER, MUMBAI</li>
                    <li>INDIABULLS SEC 103, GURUGRAM</li>
                    <li>INDIABULLS SEC 99, GURUGRAM</li>
                    <li>INDIABULLS SEC 99-A, GURUGRAM</li>
                </ul>
            </div>
        </div>
    );
};

export default Realstate;
