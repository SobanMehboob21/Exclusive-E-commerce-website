import { useState } from "react";
import logo from "../assest/logo.webp";
import { Link } from "react-router";
import "../stylesheet/Header.css";

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  return (
    <>
      <section className="header-info">
        <div className="container">
          <div className="row">
            <div className="col-lg-10">
              <div className="header-line">
                <p>
                  Summer Sale For All Swim Suits And Free Express Delivery - OFF
                  50%! <a href="#">ShopNow</a>
                </p>
              </div>
            </div>
            <div className="col-lg-2">
              <div className="language">
                English <i className="ri-arrow-down-s-line"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="header">
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <div className="logo">
                <Link to="">
                  <img className="logo-img" src={logo} />
                </Link>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="header-items">
                <ul>
                  <li>
                    <Link className="header_link" to="/">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link className="header_link" to="/signup">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link className="header_link" to="/signup">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link className="header_link" to="/signup">
                      Sign up
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="more">
                <div className="header__input">
                  <input
                    className="h_input"
                    type="text"
                    placeholder="What are you looking for?"
                  />
                  <i className="ri-search-line"></i>
                </div>

                <Link className="icon_link" to="">
                  {" "}
                  <i className="ri-heart-3-line"></i>
                </Link>
                <Link className="icon_link" to="cart">
                  {" "}
                  <i className="ri-shopping-cart-2-line"></i>
                </Link>
                {/* <button className="h__avatar__btn">
                  <i className="ri-user-3-line"></i>
                </button> */}
                <div
                  className="h__avatar__btn"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <i className="ri-user-3-line"></i>
                  {dropdownOpen && (
                    <ul className="dropdown__menu">
                      <li>
                        <a href="">
                          {" "}
                          <i className="ri-user-line"></i>
                          <span> Manage My Account</span>
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <i className="ri-settings-3-line"></i>
                          <span> My Order</span>
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <i className="ri-lock-password-line"></i>
                          <span> My Cancellations</span>
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <i className="ri-history-line"></i>
                          <span> My Reviews</span>
                        </a>
                      </li>
                      <li>
                        <a href="">
                          <i className="ri-logout-box-r-line"></i>
                          <span> Logout</span>
                        </a>
                      </li>
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    
    </>
  );
};

export default Header;
