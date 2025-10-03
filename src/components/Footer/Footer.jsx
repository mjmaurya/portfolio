// Footer.js
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-5">
      <p className="mb-0">
        © {new Date().getFullYear()} MJ Comrade. All rights reserved.
      </p>
        <p className="mb-0" style={{fontSize:'small', color:'#ccc'}}> Built with <span style={{color:'red'}}>&#9829;</span> using React & Bootstrap</p>
    </footer>
  );
};

export default Footer;
