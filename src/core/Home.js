import React, { useState, useEffect } from "react";
import "../style.css";
import "./css/home-style.css"
import Base from "./Base";
import Card from "./Components/Card";
import Footer from "./Components/Footer";
import { getProducts } from "./helper/coreapicalls";
const Home = () => {
   const [products, setProducts] = useState([]);
   const [error, setError] = useState(false);
   const [iphone, setIphone] = useState([]);
   const [mac, setMac] = useState([]);
   const [ipad, setIpad] = useState([]);

   // <------- Preload all products------>
   const loadAllProducts = () => {
      getProducts().then((data) => {
         console.log(data);
         // if (data.error) {
         //    setError(data.error);
         // } else {
         //    if (data.products.length > 0) {
         //       let iphones = data.products.filter(
         //          (product) => product.category.name == "iPhone"
         //       );
         //       if (iphones.length > 0) {
         //          setIphone(iphones);
         //       }
         //       setProducts(data.products);
         //    }
         //    if (data.products.length > 0) {
         //       let macs = data.products.filter(
         //          (product) => product.category.name == "Mac"
         //       );
         //       if (macs.length > 0) {
         //          setMac(macs);
         //       }
         //       setProducts(data.products);
         //    }
         //    if (data.products.length > 0) {
         //       let ipads = data.products.filter(
         //          (product) => product.category.name == "iPad"
         //       );
         //       if (ipads.length > 0) {
         //          setIpad(ipads);
         //       }
         //       setProducts(data.products);
         //    }
         // }
      });
   };
   useEffect(() => {
      loadAllProducts();
   }, []);
  
   return (
     <div>
       <Base />
       <section className="hero-section">
         <div className="hero-content">
           <h1 className="fade-in">iPhone 14</h1>
           <h3 className="fade-in delay-1">Two great sizes.</h3>
           <h3 className="fade-in delay-2">Now with a splash of yellow.</h3>
           <div className="price-btn fade-in delay-3">
             <span className="price">Starting from ₹69,900</span>
             <a href="/iphone" className="btn-primary">
               Buy Now
             </a>
           </div>
         </div>
         <div className="hero-image">
           <img
             src="data:image/png;base64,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"
             alt="iPhone 14"
           />
         </div>
       </section>

       <section className="features">
         <div className="feature-card">
           <i className="fas fa-camera"></i>
           <h3>Pro Camera System</h3>
           <p>Capture stunning photos in any light.</p>
         </div>
         <div className="feature-card">
           <i className="fas fa-bolt"></i>
           <h3>A15 Bionic Chip</h3>
           <p>Fast. Efficient. Powerful.</p>
         </div>
         <div className="feature-card">
           <i className="fas fa-battery-full"></i>
           <h3>All-day Battery</h3>
           <p>Stay powered from dawn to dusk.</p>
         </div>
         <div className="feature-card">
           <i className="fas fa-palette"></i>
           <h3>Vibrant Colors</h3>
           <p>Choose your favorite style.</p>
         </div>
       </section>


         
       <section className="grid-full">
         <div className="grid-product-full">
           <img src="https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/smb-accessories-201908?wid=1070&hei=480&fmt=png-alpha&.v=1563990869846"></img>
           <div className="grid-detail-sum">
             <h2>Accessories</h2>
             <p>Get things done in style.</p>
             <a href="/accessories">
               Shop now <i className="fas fa-chevron-right"></i>
             </a>
           </div>
         </div>
       </section>

       <Footer />
     </div>
   );
};

export default Home;
