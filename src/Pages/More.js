import React from "react";
import { Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom";


function Mores({show}){
    return(
        <div className="more_details">
            <Dropdown show={show}>
                <Dropdown.Menu>
                    <Dropdown.Item as={Link} to="/career">Careers</Dropdown.Item>
                    <Dropdown.Item as={Link} to="/award">Awards</Dropdown.Item>
                    <Dropdown.Item as={Link} to="/press">Press Release</Dropdown.Item>
                </Dropdown.Menu>
            </Dropdown>
        </div>
    );
};

export default Mores;
