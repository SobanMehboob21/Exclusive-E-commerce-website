import React from "react";
import "../stylesheet/newacc.css";
import side_img from "../assest/side_image.webp";
import i__google from "../assest/icon_google.webp";

const NewAcc = () => {
  return (
    <section className="new__acc">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="login_left">
              <img src={side_img} className="side_img" />
            </div>
          </div>
          
          <div className="col-lg-4">
            <div className="login_right">
              <p className="main__heading">Create an account</p>
              <p className="main__p">Enter your details below</p>
              <form className="login__form">
                <input
                  className="login__input"
                  type="text"
                  placeholder="Name"
                />
                <input
                  className="login__input"
                  type="email"
                  placeholder="Email or Phone Number"
                />
                <input
                  className="login__input"
                  type="password"
                  placeholder="password"
                />
                <div className="form__btn">
                  <button className="d__btn">Create Account</button>
                  <button className="t__btn">
                    <img className="icon__g" src={i__google} />
                    Sign up with Google
                  </button>
                  <p className="main__p">
                    Already have account? <a href="">Log in</a>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="login_left">
        <img src={side_img} className="side_img" />
      </div> */}
      {/* <div className="login_right">
        <p className="main__heading">Create an account</p>
        <p className="main__p">Enter your details below</p>
        <form className="login__form">
          <input className="login__input" type="text" placeholder="Name" />
          <input
            className="login__input"
            type="email"
            placeholder="Email or Phone Number"
          />
          <input
            className="login__input"
            type="password"
            placeholder="password"
          />
          <div className="form__btn">
            <button className="d__btn">Create Account</button>
            <button className="t__btn">
              <img className="icon__g" src={i__google} />
              Sign up with Google
            </button>
            <p className="main__p">
              Already have account? <a href="">Log in</a>
            </p>
          </div>
        </form>
      </div> */}
    </section>
  );
};

export default NewAcc;
