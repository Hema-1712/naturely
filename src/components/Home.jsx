import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaLeaf, FaShippingFast, FaHandsHelping, FaShoppingBasket } from "react-icons/fa";
import image from '../assets/images/h.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/m1.jpeg';
import image2 from '../assets/images/m2.png';
import image3 from '../assets/images/m3.png';
import heroImg from '../assets/images/h2.jpg';
function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



  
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

   <div id="manualCarousel" className="carousel slide mt-4 mb-5" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={image1} className="d-block w-100" alt="Slide 1" />
            </div>
            <div className="carousel-item">
              <img src={image2} className="d-block w-100" alt="Slide 2" />
            </div>
            <div className="carousel-item">
              <img src={image3} className="d-block w-100" alt="Slide 3" />
            </div>
           
          </div>
  
          <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>
  
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
            <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
          </div>
        </div>
  
     
     <section className="bg-light text-dark py-5">
        <div className="container d-flex flex-column flex-md-row align-items-center">
          <div className="col-md-6" data-aos="fade-right">
            <h1 className="fw-bold text-success mb-3">
              Eat Fresh, Live Healthy 🌱
            </h1>
            <p className="lead">
              Discover the goodness of 100% organic and natural foods directly
              from trusted farmers to your table.
            </p>
            <Link to="/shop" className="btn btn-success btn-lg mt-3">
              Shop Now
            </Link>
          </div>
          <div className="col-md-6 text-center mt-4 mt-md-0" data-aos="fade-left">
            <img
              src={heroImg}
              alt="Organic Food"
              className="img-fluid rounded shadow"
              style={{ maxHeight: "400px" }}
            />
          </div>
        </div>
      </section>



      <div className="container mt-5 mb-5">
        <h2 className="fw-bold text-center text-success mb-5">Our Services</h2>
        
        <div className="row g-4">
          
          {/* Service 1 */}
          <div className="col-md-3">
            <div className="card shadow h-100 text-center p-4 border-0">
              <FaLeaf size={40} className="text-success mb-3" />
              <h5 className="fw-bold">100% Organic Products</h5>
              <p>
                Fresh, chemical-free fruits, vegetables, and groceries sourced directly from trusted farmers.
              </p>
            </div>
          </div>

          {/* Service 2 */}
          <div className="col-md-3">
            <div className="card shadow h-100 text-center p-4 border-0">
              <FaShippingFast size={40} className="text-success mb-3" />
              <h5 className="fw-bold">Fast & Safe Delivery</h5>
              <p>
                We ensure safe, hygienic, and on-time delivery right at your doorstep.
              </p>
            </div>
          </div>

          {/* Service 3 */}
          <div className="col-md-3">
            <div className="card shadow h-100 text-center p-4 border-0">
              <FaHandsHelping size={40} className="text-success mb-3" />
              <h5 className="fw-bold">Farmer Partnerships</h5>
              <p>
                Supporting local farmers by connecting them with customers who value organic food.
              </p>
            </div>
          </div>

          {/* Service 4 */}
          <div className="col-md-3">
            <div className="card shadow h-100 text-center p-4 border-0">
              <FaShoppingBasket size={40} className="text-success mb-3" />
              <h5 className="fw-bold">Online Store</h5>
              <p>
                A simple and convenient online shopping experience with secure payment options.
              </p>
            </div>
          </div>

        </div>
      </div>
 

      {/* About Teaser */}
        <div className="container text-center mt-5 mb-5" data-aos="zoom-in">
          <h2 className="fw-bold text-success">Why Choose Us?</h2>
          <p className="mt-3 mb-4">
            We are dedicated to providing fresh, eco-friendly, and chemical-free
            food products that improve health and support sustainable farming.
          </p>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card shadow p-3 h-100">
                <h5>Farm Fresh</h5>
                <p>Directly sourced from trusted farmers with no middlemen.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow p-3 h-100">
                <h5>100% Organic</h5>
                <p>No harmful chemicals, pesticides, or preservatives.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow p-3 h-100">
                <h5>Sustainable</h5>
                <p>Supporting eco-friendly farming for a greener planet.</p>
              </div>
            </div>
          </div>
        </div>
<div className="container mt-5 mb-5">
     <img  src={image}         alt="organic image" className="img-fluid rounded shadow"/>
                 </div>
{/* Testimonials */}
  <div className="container text-center mt-5 mb-5">
    <h2 className="fw-bold text-success mb-4">What Our Customers Say</h2>
    <div className="row g-4">
      <div className="col-md-4">
        <div className="card shadow p-3">
          <p>"The organic fruits are so fresh and tasty! My kids love them."</p>
          <h6 className="text-success">– Ramesh, Bangalore</h6>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow p-3">
          <p>"I finally found genuine organic rice. Best quality ever!"</p>
          <h6 className="text-success">– Priya, Chennai</h6>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow p-3">
          <p>"Fast delivery and authentic products. Highly recommended."</p>
          <h6 className="text-success">– Arjun, Hyderabad</h6>
        </div>
      </div>
    </div>
  </div>

      {/* Call To Action */}
      <section className="py-5 bg-success text-white text-center">
        <div className="container" data-aos="fade-up">
          <h2 className="fw-bold">Join the Organic Movement Today 🌍</h2>
          <p className="mb-4">
            Start your journey to a healthier lifestyle with our organic products.
          </p>
          <Link to="/about" className="btn btn-light fw-bold px-4">
            Learn More
          </Link>
        </div>
      </section>
    
    
     
  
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
  
  export default Home;
  