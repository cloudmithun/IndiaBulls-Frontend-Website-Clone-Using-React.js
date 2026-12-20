import React from "react";
import { Dropdown } from "react-bootstrap";


function Mores({show}){
    return(
        <div className="more_details">
            <Dropdown show={show}>
                <Dropdown.Menu>
                    <Dropdown.Item href="Career">Careers</Dropdown.Item>
                    <Dropdown.Item href="Award">Awards</Dropdown.Item>
                    <Dropdown.Item href="Press">Press Release</Dropdown.Item>
                </Dropdown.Menu>
            </Dropdown>
        </div>
    );
};

export default Mores;
