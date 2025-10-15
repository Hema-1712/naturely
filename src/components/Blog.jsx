import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image from '../assets/images/b.jpg';
import img1 from '../assets/images/b1.jpg';
import img2 from '../assets/images/b2.jpg';
import img3 from '../assets/images/b3.jpg';
import { BsChevronDown, BsChevronUp } from "react-icons/bs";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


 const posts = [
    {
      id: 1,
      title: "5 Benefits of Switching to Organic Food",
      excerpt: "Discover how organic food can boost your health, support local farmers, and protect the planet.",
      date: "Oct 10, 2025",
      author: "GreenHarvest Team",
      image: img1,
    },
    {
      id: 2,
      title: "Healthy Recipes with Fresh Organic Vegetables",
      excerpt: "Simple and delicious recipes that use seasonal organic produce for a healthier lifestyle.",
      date: "Oct 5, 2025",
      author: "Chef Ananya",
      image: img2,
    },
    {
      id: 3,
      title: "Why Sustainable Farming Matters",
      excerpt: "Learn how eco-friendly farming practices help preserve biodiversity and soil health.",
      date: "Sep 28, 2025",
      author: "Eco Blogger",
      image: img3,
    },
 ]
 
  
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
<div className="container mt-5 mb-5">
     <img  src={image}         alt="organic image" className="img-fluid rounded shadow"/>
                 </div>
  
     
   
   
      <div className="container mt-5 mb-5">
        <h2 className="fw-bold text-success text-center mb-4">Our Blog</h2>
        <p className="text-center mb-5">
          Explore tips, recipes, and stories about healthy living and sustainable farming.
        </p>

        <div className="row g-4">
          {posts.map((post) => (
            <div className="col-md-4" key={post.id}>
              <div className="card h-100 shadow">
                <img
                  src={post.image}
                  alt={post.title}
                  className="card-img-top"
                  style={{ height: "220px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
                    {post.date} • {post.author}
                  </p>
                  <p className="card-text">{post.excerpt}</p>
                  <a href={`/blog/${post.id}`} className="btn btn-sm btn-success">
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
 

  
    

    

      <div className="text-center mt-5 mb-5">
        <h5>Still need help?</h5>
        <p>Contact our support team and we’ll assist you as soon as possible.</p>
        <Link to="/contact" className="btn btn-success">Contact Support</Link>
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
  
  export default Blog;
  