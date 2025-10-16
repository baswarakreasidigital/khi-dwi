import React from "react";
import "./produk.scss";
import Card from "./card/card.jsx";

const Produk = () => {
  return (
    <div id="produk" className="produk">
      <div className="container-produk">
        <div className="container">
          <div className="header-produk">
            <div className="judul-produk">OUR HOME</div>
          </div>
        </div>
        <Card />
      </div>
    </div>
  );
};

export default Produk;
