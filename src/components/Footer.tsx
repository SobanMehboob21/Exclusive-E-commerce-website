import React from "react";
import qrcode from "../assest/qr_code.webp";
import play_store from "../assest/googleplay.webp";
import app_store from "../assest/appstore.webp";
import "../stylesheet/Footer.css";
import { Link } from "react-router";

const Footer = () => {
  return (
    <>
   
  

      <section className="footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <div className="footer_content">
                <a href="" className="f__logo">
                  Exclusive
                </a>
                <p className="f__heading">Subscribe</p>
                <p className="f__p">Get 10% off your first order</p>
                <div className="f__input_icon">
                  <input
                    className="f__input"
                    type="email"
                    placeholder="Enter your email"
                  />
                  <i className="ri-send-plane-2-line"></i>
                </div>
              </div>
            </div>
            <div className="col-lg-2">
              <div className="footer_content">
                <p className="f__heading">Support</p>
                <p className="f__p">
                  111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
                </p>
                <p className="f__p">exclusive@gmail.com</p>
                <p className="f__p">+88015-88888-9999</p>
              </div>
            </div>
            <div className="col-lg-2">
              <div className="footer_content">
                <p className="f__heading">Account</p>
                <a href="" className="f__p">
                  My Account
                </a>
                <a href="" className="f__p">
                  Login / Register
                </a>
                <a href="" className="f__p">
                  Cart
                </a>
                <a href="" className="f__p">
                  Wishlist
                </a>
                <a href="" className="f__p">
                  Shop
                </a>
              </div>
            </div>
            <div className="col-lg-2">
              <div className="footer_content">
                <p className="f__heading">Quick Link</p>
                <a href="" className="f__p">
                  Privacy Policy
                </a>
                <a href="" className="f__p">
                  Terms Of Use
                </a>
                <a href="" className="f__p">
                  FAQ
                </a>
                <a href="" className="f__p">
                  Contact
                </a>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="footer_content">
                <p className="f__heading">Download App</p>
                <div className="footer__imgs">
                  <p className="f__p">Save $3 with App New User Only</p>
                  <div className="f__imgs">
                    <img className="qr" src={qrcode} />
                    <div className="f__imgs__a">
                      <a href="">
                        {" "}
                        <img className="f-img" src={play_store} />
                      </a>
                      <a href="">
                        {" "}
                        <img className="f-img" src={app_store} />
                      </a>
                    </div>
                  </div>
                  <div className="f__icons">
                    <a href="">
                      <i className="ri-facebook-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-twitter-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-instagram-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-linkedin-line"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cp__rgt">
          &copy; Copyright Rimel 2022. All right reserved
        </div>
      </section>
    </>
  );
};

export default Footer;
