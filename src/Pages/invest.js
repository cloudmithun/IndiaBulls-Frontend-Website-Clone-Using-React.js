import React from "react";
import { Dropdown } from "react-bootstrap";
import { NavLink } from "react-router-dom";

function Investor({ show }) {
    return (
        <div className="investor_dropdown">
            <Dropdown show={show}>
                <Dropdown.Menu>
                    <Dropdown.Item as={NavLink} to="/annual">Annual Secretarial Compliance Report</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/indiabulls-assets/public/pdfs/1776078998_YAARI_Annual_Secretarial_Compliance_2021-22.pdf">AGM/GM/Postal Ballot</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=special-window-for-re-lodgement-of-transfer-requests-of-physical-shares">Special Window for Re-lodgement of Transfer Request of Physical Shares</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=investor-relations">Investor Relations</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=disclosure-under-lodr-reg-308&year=" rel="noopener noreferrer">Disclosure under LODR Reg 30(8)</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=financials">Financials</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=annual-reports">Annual Report</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=scheme-of-arrangement">Scheme of Arrangement</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=codes-and-policies">Codes and Policies</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=kyc-updation">KYC Updation</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=scheme-of-arrangment-2023">Scheme of Arrangement - 2023</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=board-and-committees">Board and Committees</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=board-and-committees">Financials of Subsidiaries</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=shareholding-pattern">Shareholding Pattern</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=newspaper-advertisement">Newspaper Advertisement</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=earning-updates">Earning Updates</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor?slug=disclosures-under-regulation-46-of-sebi-lodr-regulations-2015">Disclosure Under Regulation 46 of SEBI (LODR) Regulations, 2015</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/investor-help-desk">Investor Help Desk</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/listing-information">Listing Information</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/odr-portal">ODR Portal</Dropdown.Item>
                    <Dropdown.Item as="a" href="https://www.indiabulls.com/indiabulls-ltd">Indiabulls Limited</Dropdown.Item>
                </Dropdown.Menu>
            </Dropdown>
        </div>
    );
};

export default Investor;