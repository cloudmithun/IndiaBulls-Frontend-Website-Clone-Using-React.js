import React from "react";
import { Dropdown } from "react-bootstrap";


function OtherBusiness({ show }){
    return(
        <div className="main_buisness">
          <Dropdown show={show}>
            <Dropdown.Menu>
              <Dropdown.Item href="https://www.indiabullssecurities.com/">Capital Market</Dropdown.Item>
              <Dropdown.Item href="Nbfccode">NBFC</Dropdown.Item>
              <Dropdown.Item href="Equipmental">Construction Equipment</Dropdown.Item>
              <Dropdown.Item href="Asets">Asset Reconstruction</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
    );
};

export default OtherBusiness;
