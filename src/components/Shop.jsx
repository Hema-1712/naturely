import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaLeaf } from "react-icons/fa";

import img1 from "../assets/images/p1.jpeg";
import img2 from "../assets/images/p2.jpeg";
import img3 from "../assets/images/p3.jpeg";
import img4 from "../assets/images/p4.jpeg";
import img5 from "../assets/images/p5.jpeg";
import img6 from "../assets/images/p6.jpeg";
import img7 from "../assets/images/p7.jpeg";
import img8 from "../assets/images/p8.jpeg";
import img9 from "../assets/images/p9.jpeg";
import img10 from "../assets/images/p10.jpeg";
import img11 from "../assets/images/p11.jpeg";
import img12 from "../assets/images/p12.jpeg";
import img13 from "../assets/images/p13.jpeg";
import img14 from "../assets/images/p14.jpeg";
import img15 from "../assets/images/p15.jpeg";
import img16 from "../assets/images/p16.jpeg";
import img17 from "../assets/images/p17.jpg";
import img18 from "../assets/images/p18.jpg";
import img19 from "../assets/images/p19.jpg";
import img20 from "../assets/images/p20.jpg";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



  const products = [
    { id: 1, name: "Millet Flour", price: "₹150 / kg", image: img1 },
    { id: 2, name: "Jaggery", price: "₹80 / kg", image: img2 },
    { id: 3, name: "Honey", price: "₹290 / 1ltr", image: img3 },
    { id: 4, name: "Pearl Millet", price: "₹140 / 1kg", image: img4 },
        { id: 4, name: "Finger Millet", price: "₹200 / 1kg", image: img5 },
    { id: 4, name: "Kodo Millet", price: "₹240 / 1kg", image: img6 },
    { id: 4, name: "Little Millet", price: "₹210 / 1kg", image: img7 },
    { id: 4, name: "Barnyard Millet", price: "₹160 / 1kg", image: img8 },
    { id: 4, name: "Foxtail Millet", price: "₹190 / 1kg", image: img9 },
    { id: 4, name: "Proso Millet", price: "₹160 / 1kg", image: img10 },
    { id: 4, name: "Brindle Berry", price: "₹235 / 1kg", image: img11},
    { id: 4, name: "Cold Pressed Seaseeme Oil", price: "₹340 / 1ltr", image: img12 },
    { id: 4, name: "Cold Pressed Groundnut Oil", price: "₹250 / 1ltr", image: img13},
    { id: 4, name: "  Cold Pressed Coconut Oil", price: "₹440 / 1ltr", image: img14},
    { id: 4, name: "Red Banana Malt", price: "₹240 / 1/2kg", image: img15},
    { id: 4, name: "ABC Malt", price: "₹290 / 1/2kg", image: img16 },
    { id: 4, name: "Organic Apple", price: "₹240 / 1kg", image: img17 },
    { id: 4, name: "Green Carrot", price: "₹140 / 1kg", image: img18 },
    { id: 4, name: "Green Spinach", price: "₹90 / bunch", image: img19 },
    { id: 4, name: "Green Leaves", price: "₹140 / bunch", image: img20 },

  ];

  
  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'darkgreen' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        NATURELY
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-black d-flex align-items-center">Our Shop</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/blog" className="nav-link text-black d-flex align-items-center">Blog</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/track" className="nav-link text-black d-flex align-items-center">Track By Order</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

      

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>



      <div className="container">
        <h2 className="fw-bold text-success text-center mb-4">
          <FaLeaf className="me-2" /> Our Shop
        </h2>
        <p className="text-center mb-5">
          Explore our wide range of fresh organic products directly sourced from trusted farmers.
        </p>

        <div className="row g-4">
          {products.map((product) => (
            <div className="col-md-3" key={product.id}>
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h5 className="fw-bold">{product.name}</h5>
                  <p className="text-muted">{product.price}</p>
                  <button className="btn btn-success me-2">
                    <FaShoppingCart className="me-1" /> Add to Cart
                  </button>
                  <button className="btn btn-outline-success">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    
 

  
     {/* Newsletter Section */}
  <div className="container text-center mt-5 mb-5">
    <h2 className="fw-bold text-success">Stay Updated 🌿</h2>
    <p>Subscribe to get the latest offers, new arrivals, and health tips.</p>
    <form className="d-flex justify-content-center mt-3">
      <input
        type="email"
        className="form-control w-50"
        placeholder="Enter your email"
      />
      <button className="btn btn-success ms-2">Subscribe</button>
    </form>
  </div>

   
    {/* Stats Section */}
  <div className="container mt-5 mb-5">
    <div className="row">
      <div className="col-md-3">
        <h2>10K+</h2>
        <p>Happy Customers</p>
      </div>
      <div className="col-md-3">
        <h2>500+</h2>
        <p>Organic Products</p>
      </div>
      <div className="col-md-3">
        <h2>100+</h2>
        <p>Farmers Connected</p>
      </div>
      <div className="col-md-3">
        <h2>15+</h2>
        <p>Cities Served</p>
      </div>
    </div>
  </div>

    
     
  
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               Naturely
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
                            <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>Naturely&copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Shop;
  