import React from "react";
import banner from "../assest/banner.webp";
import apple_logo from "../assest/apple__logo.webp";
import consl from "../assest/consol.webp";
import tv from "../assest/tv.webp";
import kb from "../assest/kb.webp";
import chair from "../assest/chair.webp";
import mobile from "../assest/mobile.webp";
import comp from "../assest/computer.webp";
import sm from "../assest/smartwatch.webp";
import camera from "../assest/camera.webp";
import hp from "../assest/headphone.webp";
import gaming from "../assest/gamepad.webp";
import jkt from "../assest/jacket.webp";
import bag from "../assest/bag.webp";
import mp from "../assest/mp.webp";
import table from "../assest/table.webp";
import b_two from "../assest/banner__two.webp";
import dfood from "../assest/dfood.webp";
import cmra from "../assest/cmra.webp";
import lptp from "../assest/lptp.webp";
import sc from "../assest/sc.webp";
import car from "../assest/car.webp";
import shoes from "../assest/shoes.webp";
import congame from "../assest/congame.webp";
import jack from "../assest/jack.webp";
import new_1 from "../assest/new_1.webp";
import new_2 from "../assest/new_2.webp";
import new_3 from "../assest/new_3.webp";
import new_4 from "../assest/new_4.webp";
import deli from "../assest/deli.webp";
import cus__ser from "../assest/cus__ser.webp";
import mon__back from "../assest/mon__back.webp";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Navigation, Pagination } from "swiper/modules";

import "../stylesheet/Home.css";

const Home = () => {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <div className="side__bar">
                <ul>
                  <li>
                    <a href="">
                      Woman’s Fashion <i className="ri-arrow-right-s-line"></i>
                    </a>
                  </li>
                  <li>
                    <a href="">
                      Man's Fashion <i className="ri-arrow-right-s-line"></i>
                    </a>
                  </li>
                  <li>
                    <a href="">Electronics</a>
                  </li>
                  <li>
                    <a href="">Home & Lifestyle</a>
                  </li>
                  <li>
                    <a href="">Medicine</a>
                  </li>
                  <li>
                    <a href="">Sports & Outdoor</a>
                  </li>
                  <li>
                    <a href="">Baby’s & Toys</a>
                  </li>
                  <li>
                    <a href="">Groceries & Pets</a>
                  </li>
                  <li>
                    <a href="">Health & Beauty</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-9">
              <div className="banner__swiper">
                <Swiper
                  pagination={true}
                  modules={[Pagination]}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="banner__img">
                      <div className="b__img__content">
                        <div className="apple_img_c">
                          <img className="apple" src={apple_logo} />
                          <p className="main__p">iPhone 14 Series</p>
                        </div>
                        <div className="b__heading">
                          <p className="banner__h"> Up to 10% off Voucher</p>
                        </div>
                        <div className="shop__link">
                          <a href="">Shop Now </a>
                          <i className="ri-arrow-right-line"></i>
                        </div>
                      </div>
                      <img className="b__img" src={banner} />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="banner__img">
                      <div className="b__img__content">
                        <div className="apple_img_c">
                          <img className="apple" src={apple_logo} />
                          <p className="main__p">iPhone 14 Series</p>
                        </div>
                        <div className="b__heading">
                          <p className="banner__h"> Up to 10% off Voucher</p>
                        </div>
                        <div className="shop__link">
                          <a href="">Shop Now </a>
                          <i className="ri-arrow-right-line"></i>
                        </div>
                      </div>
                      <img className="b__img" src={banner} />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="banner__img">
                      <div className="b__img__content">
                        <div className="apple_img_c">
                          <img className="apple" src={apple_logo} />
                          <p className="main__p">iPhone 14 Series</p>
                        </div>
                        <div className="b__heading">
                          <p className="banner__h"> Up to 10% off Voucher</p>
                        </div>
                        <div className="shop__link">
                          <a href="">Shop Now </a>
                          <i className="ri-arrow-right-line"></i>
                        </div>
                      </div>
                      <img className="b__img" src={banner} />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="banner__img">
                      <div className="b__img__content">
                        <div className="apple_img_c">
                          <img className="apple" src={apple_logo} />
                          <p className="main__p">iPhone 14 Series</p>
                        </div>
                        <div className="b__heading">
                          <p className="banner__h"> Up to 10% off Voucher</p>
                        </div>
                        <div className="shop__link">
                          <a href="">Shop Now </a>
                          <i className="ri-arrow-right-line"></i>
                        </div>
                      </div>
                      <img className="b__img" src={banner} />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="banner__img">
                      <div className="b__img__content">
                        <div className="apple_img_c">
                          <img className="apple" src={apple_logo} />
                          <p className="main__p">iPhone 14 Series</p>
                        </div>
                        <div className="b__heading">
                          <p className="banner__h"> Up to 10% off Voucher</p>
                        </div>
                        <div className="shop__link">
                          <a href="">Shop Now </a>
                          <i className="ri-arrow-right-line"></i>
                        </div>
                      </div>
                      <img className="b__img" src={banner} />
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="main__headings no__border" >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">Today’s</div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="wrap">
                <div className="heading__and_time__wrap">
                  <div className="same__headings">
                    <p className="main__heading">Flash Sales</p>
                  </div>

                  <div className="main">
                    <div className="day">
                      <p className="time_count">Days</p>
                      <p className="time">03</p>
                    </div>

                    <span className="dots">:</span>

                    <div className="day">
                      <p className="time_count">Hours</p>
                      <p className="time">23</p>
                    </div>

                    <span className="dots">:</span>

                    <div className="day">
                      <p className="time_count">Minutes</p>
                      <p className="time">19</p>
                    </div>

                    <span className="dots">:</span>

                    <div className="day">
                      <p className="time_count">Seconds</p>
                      <p className="time">56</p>
                    </div>
                  </div>
                </div>

                <div className="swiper__arrows">
                  <div className="left">
                    <i className="ri-arrow-left-line"></i>
                  </div>
                  <div className="right">
                    <i className="ri-arrow-right-line"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="main__headings">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">Today’s</div>
              </div>
            </div>

            <div className="col-lg-2">
              <div className="same__headings">
                <p className="main__heading">Flash Sales</p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="main">
                <div className="d">
                  <p className="t_c">Days</p>
                  <p className="t">03</p>
                </div>

                <span className="dots">:</span>

                <div className="d">
                  <p className="t_c">Hours</p>
                  <p className="t">23</p>
                </div>

                <span className="dots">:</span>

                <div className="d">
                  <p className="t_c">Minutes</p>
                  <p className="t">19</p>
                </div>

                <span className="dots">:</span>

                <div className="d">
                  <p className="t_c">Seconds</p>
                  <p className="t">56</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="swiper__arrows">
                <div className="left">
                  <i className="ri-arrow-left-line"></i>
                </div>
                <div className="right">
                  <i className="ri-arrow-right-line"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <section className="f__sales main__padding">
        <div className="container">
          <div className="row">
            {/* <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">Today’s</div>
              </div>
            </div>

            <div className="col-lg-2">
              <div className="same__headings">
                <p className="main__heading">Flash Sales</p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="main">
                <div className="d">
                  <p className="t_c">Days</p>
                  <p className="t">03</p>
                </div>

                <span className="dots">:</span>

                <div className="d">
                  <p className="t_c">Hours</p>
                  <p className="t">23</p>
                </div>

                <span className="dots">:</span>

                <div className="d">
                  <p className="t_c">Minutes</p>
                  <p className="t">19</p>
                </div>

                <span className="dots">:</span>

                <div className="d">
                  <p className="t_c">Seconds</p>
                  <p className="t">56</p>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="swiper__arrows">
                <div className="left">
                  <i className="ri-arrow-left-line"></i>
                </div>
                <div className="right">
                  <i className="ri-arrow-right-line"></i>
                </div>
              </div>
            </div> */}

            <div className="col-lg-12">
              <div className="custom__cards">
                <Swiper
                  slidesPerView={4}
                  spaceBetween={30}
                  navigation={{
                    nextEl: ".right",
                    prevEl: ".left",
                  }}
                  loop={true}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="card_wrapper">
                      <div className="card__head">
                        <img className="card__img" src={consl} />
                        <button className="add_to_cart_btn">Add to Cart</button>
                        <div className="discount">-40%</div>
                        <div className="card__icons">
                          <a href="">
                            <i className="ri-heart-line"></i>
                          </a>
                          <a href="">
                            <i className="ri-eye-line"></i>
                          </a>
                        </div>
                      </div>
                      <div className="card__body">
                        <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                        <p className="same_card_price">
                          $120 <span className="same_cut_price">$160</span>
                        </p>
                        <div className="same_rating">
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          (88)
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="card_wrapper">
                      <div className="card__head">
                        <img className="card__img" src={chair} />
                        <button className="add_to_cart_btn">Add to Cart</button>
                        <div className="discount">-40%</div>
                        <div className="card__icons">
                          <a href="">
                            <i className="ri-heart-line"></i>
                          </a>
                          <a href="">
                            <i className="ri-eye-line"></i>
                          </a>
                        </div>
                      </div>
                      <div className="card__body">
                        <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                        <p className="same_card_price">
                          $120 <span className="same_cut_price">$160</span>
                        </p>
                        <div className="same_rating">
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          (88)
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>
                    <div className="card_wrapper">
                      <div className="card__head">
                        <img className="card__img" src={kb} />
                        <button className="add_to_cart_btn">Add to Cart</button>
                        <div className="discount">-40%</div>
                        <div className="card__icons">
                          <a href="">
                            <i className="ri-heart-line"></i>
                          </a>
                          <a href="">
                            <i className="ri-eye-line"></i>
                          </a>
                        </div>
                      </div>
                      <div className="card__body">
                        <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                        <p className="same_card_price">
                          $120 <span className="same_cut_price">$160</span>
                        </p>
                        <div className="same_rating">
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          (88)
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card_wrapper">
                      <div className="card__head">
                        <img className="card__img" src={tv} />
                        <button className="add_to_cart_btn">Add to Cart</button>
                        <div className="discount">-40%</div>
                        <div className="card__icons">
                          <a href="">
                            <i className="ri-heart-line"></i>
                          </a>
                          <a href="">
                            <i className="ri-eye-line"></i>
                          </a>
                        </div>
                      </div>
                      <div className="card__body">
                        <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                        <p className="same_card_price">
                          $120 <span className="same_cut_price">$160</span>
                        </p>
                        <div className="same_rating">
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          (88)
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="card_wrapper">
                      <div className="card__head">
                        <img className="card__img" src={chair} />
                        <button className="add_to_cart_btn">Add to Cart</button>
                        <div className="discount">-40%</div>
                        <div className="card__icons">
                          <a href="">
                            <i className="ri-heart-line"></i>
                          </a>
                          <a href="">
                            <i className="ri-eye-line"></i>
                          </a>
                        </div>
                      </div>
                      <div className="card__body">
                        <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                        <p className="same_card_price">
                          $120 <span className="same_cut_price">$160</span>
                        </p>
                        <div className="same_rating">
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          <i className="ri-star-fill"></i>
                          (88)
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="sales__btn">
                <button className="d__btn">View All Products</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="main__headings">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">Categories</div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="wrap">
                <div className="heading__and_time__wrap">
                  <div className="same__headings">
                    <p className="main__heading">Browse By Category</p>
                  </div>
                </div>

                <div className="swiper__arrows">
                  <div className="cate_left">
                    <i className="ri-arrow-left-line"></i>
                  </div>
                  <div className="cate_right">
                    <i className="ri-arrow-right-line"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="main__headings">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">Categories</div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="same__headings">
                <p className="main__heading">Browse By Category</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="swiper__arrows">
                <div className="cate_left">
                  <i className="ri-arrow-left-line"></i>
                </div>
                <div className="cate_right">
                  <i className="ri-arrow-right-line"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <section className="categories main__padding">
        <div className="container">
          <div className="row">
            {/* <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">Categories</div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="same__headings">
                <p className="main__heading">Browse By Category</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="swiper__arrows">
                <div className="cate_left">
                  <i className="ri-arrow-left-line"></i>
                </div>
                <div className="cate_right">
                  <i className="ri-arrow-right-line"></i>
                </div>
              </div>
            </div> */}

            <div className="col-lg-12">
              <div className="cate_card">
                <Swiper
                  slidesPerView={6}
                  spaceBetween={30}
                  navigation={{
                    nextEl: ".cate_right",
                    prevEl: ".cate_left",
                  }}
                  loop={true}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="cate_wrapper">
                      <img src={mobile} className="cate_img" />
                      <p className="cate_text">Phones</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="cate_wrapper">
                      <img src={comp} className="cate_img" />
                      <p className="cate_text">Computer</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="cate_wrapper">
                      <img src={sm} className="cate_img" />
                      <p className="cate_text">SmartWatch</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="cate_wrapper">
                      <img src={camera} className="cate_img" />
                      <p className="cate_text">camera</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="cate_wrapper">
                      <img src={hp} className="cate_img" />
                      <p className="cate_text">Headphones</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="cate_wrapper">
                      <img src={gaming} className="cate_img" />
                      <p className="cate_text">Gaming</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="cate_wrapper">
                      <img src={camera} className="cate_img" />
                      <p className="cate_text">camera</p>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="cate_wrapper">
                      <img src={hp} className="cate_img" />
                      <p className="cate_text">Headphones</p>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="main__headings">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">This Month</div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="wrap">
                <div className="heading__and_time__wrap">
                  <div className="same__headings">
                    <p className="main__heading">Best Selling Products</p>
                  </div>
                </div>

                <div className="swiper__arrows">
                  <button className="d__btn">View More</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="main__headings">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">This Month</div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="same__headings">
                <p className="main__heading">Best Selling Products</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="swiper__arrows">
                <button className="d__btn">View More</button>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* <section className="best__selling main__padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">This Month</div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="same__headings">
                <p className="main__heading">Best Selling Products</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="best__selling_btn">
                <button className="d__btn">View All</button>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <section className="best__selling__cards">
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <div className="card_wrapper">
                <div className="card__head">
                  <img className="card__img" src={jkt} />

                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <p className="same_card_price">
                    $120 <span className="same_cut_price">$160</span>
                  </p>
                  <div className="same_rating">
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    (88)
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="card_wrapper">
                <div className="card__head">
                  <img className="card__img" src={bag} />

                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <p className="same_card_price">
                    $120 <span className="same_cut_price">$160</span>
                  </p>
                  <div className="same_rating">
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    (88)
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="card_wrapper">
                <div className="card__head">
                  <img className="card__img" src={mp} />

                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <p className="same_card_price">
                    $120 <span className="same_cut_price">$160</span>
                  </p>
                  <div className="same_rating">
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    (88)
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="card_wrapper">
                <div className="card__head">
                  <img className="card__img" src={table} />

                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <p className="same_card_price">
                    $120 <span className="same_cut_price">$160</span>
                  </p>
                  <div className="same_rating">
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    (88)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="banner__two main__padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ex_b_t">
                <img className="ban__img" src={b_two} />
                <div className="banner_t_content">
                  <p className="main_b_t">Categories</p>
                  <p className="main_b_h">Enhance Your Music Experience</p>

                  <div className="date__balls">
                    <div className="date_b">
                      <p className="tick">5</p>
                      <p className="tock">Days</p>
                    </div>
                    <div className="date_b">
                      <p className="tick">23</p>
                      <p className="tock">Hours</p>
                    </div>
                    <div className="date_b">
                      <p className="tick">59</p>
                      <p className="tock">Minutes</p>
                    </div>
                    <div className="date_b">
                      <p className="tick">35</p>
                      <p className="tock">Seconds</p>
                    </div>
                  </div>
                  <button className="d__btn">Buy Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="main__headings no__border">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">Our Products</div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="wrap">
                <div className="heading__and_time__wrap">
                  <div className="same__headings">
                    <p className="main__heading">Explore Our Products</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="our__p_h main__padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">Our Products</div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="same__headings">
                <p className="main__heading">Explore Our Products</p>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <section className="our__p main__padding" >
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <div className="card_wrapper">
                <div className="card__head">
                  <img className="card__img" src={dfood} />
                  <button className="add_to_cart_btn">Add to Cart</button>
                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <p className="same_card_price">
                    $120 <span className="same_cut_price">$160</span>
                  </p>
                  <div className="same_rating">
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    (88)
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="card_wrapper">
                <div className="card__head">
                  <img className="card__img" src={cmra} />
                  <button className="add_to_cart_btn">Add to Cart</button>
                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <p className="same_card_price">
                    $120 <span className="same_cut_price">$160</span>
                  </p>
                  <div className="same_rating">
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    (88)
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="card_wrapper">
                <div className="card__head">
                  <img className="card__img" src={lptp} />
                  <button className="add_to_cart_btn">Add to Cart</button>
                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <p className="same_card_price">
                    $120 <span className="same_cut_price">$160</span>
                  </p>
                  <div className="same_rating">
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    (88)
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="card_wrapper">
                <div className="card__head">
                  <img className="card__img" src={car} />
                  <button className="add_to_cart_btn">Add to Cart</button>
                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <p className="same_card_price">
                    $120 <span className="same_cut_price">$160</span>
                  </p>
                  <div className="same_rating">
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    <i className="ri-star-fill"></i>
                    (88)
                  </div>
                </div>
              </div>
            </div>

              <div className="col-lg-3">
              <div className="card_wrapper cards__margin">
                <div className="card__head">
                  <img className="card__img" src={shoes} />

                  <div className="new_tag">New</div>
                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <div className="card__pricess">
                    <p className="same_card_price">$120</p>
                    <div className="same_rating">
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                    </div>
                    <span className="same_rating">(88)</span>
                  </div>
                  <div className="change__colors">
                    <button className="circle__one"></button>
                    <button className="circle__two"></button>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="card_wrapper cards__margin">
                <div className="card__head">
                  <img className="card__img" src={congame} />

                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <div className="card__pricess">
                    <p className="same_card_price">$120</p>
                    <div className="same_rating">
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                    </div>
                    <span className="same_rating">(88)</span>
                  </div>
                  <div className="change__colors">
                    <button className="circle__one"></button>
                    <button className="circle__two"></button>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="card_wrapper cards__margin">
                <div className="card__head">
                  <img className="card__img" src={jack} />

                  <div className="new_tag">New</div>
                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <div className="card__pricess">
                    <p className="same_card_price">$120</p>
                    <div className="same_rating">
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                    </div>
                    <span className="same_rating">(88)</span>
                  </div>
                  <div className="change__colors">
                    <button className="circle__one"></button>
                    <button className="circle__two"></button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-3">
              <div className="card_wrapper cards__margin">
                <div className="card__head">
                  <img className="card__img" src={sc} />

                  <div className="card__icons">
                    <a href="">
                      <i className="ri-heart-line"></i>
                    </a>
                    <a href="">
                      <i className="ri-eye-line"></i>
                    </a>
                  </div>
                </div>
                <div className="card__body">
                  <p className="same_card_p">HAVIT HV-G92 Gamepad</p>
                  <div className="card__pricess">
                    <p className="same_card_price">$120</p>
                    <div className="same_rating">
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                    </div>
                    <span className="same_rating">(88)</span>
                  </div>
                  <div className="change__colors">
                    <button className="circle__one"></button>
                    <button className="circle__two"></button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="sales__btn">
                <button className="d__btn">View All Products</button>
              </div>
            </div>
          </div>
        </div>
      </section>

     

      <section className="main__headings no__border">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">Featured</div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="wrap">
                <div className="heading__and_time__wrap">
                  <div className="same__headings">
                    <p className="main__heading">New Arrival</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="main__headings">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">Featured</div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="same__headings">
                <p className="main__heading">New Arrival</p>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <section className="new_arrival main__padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="new__arival_imgs">
                <img src={new_1} className="newOne" />
                <div className="newOne__content">
                  <p className="new__heading">PlayStation 5</p>
                  <p className="new__text">
                    Black and White version of the PS5 coming out on sale.
                  </p>
                  <a href="">Shop Now</a>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="new_arrival_wrapper">
                <div className="new__arival_imgs">
                  <img src={new_2} />
                  <div className="newOne__content">
                    <p className="new__heading">Women’s Collections</p>
                    <p className="new__text">
                      Featured woman collections that give you another vibe.
                    </p>
                    <a href="">Shop Now</a>
                  </div>
                </div>

                <div className="two__images">
                  <div className="new__arival_imgs">
                    <img src={new_3} />
                    <div className="newOne__content">
                      <p className="new__heading">Speakers</p>
                      <p className="new__text">Amazon wireless speakers</p>
                      <a href="">Shop Now</a>
                    </div>
                  </div>

                  <div className="new__arival_imgs">
                    <img src={new_4} />
                    <div className="newOne__content">
                      <p className="new__heading">Perfume</p>
                      <p className="new__text">GUCCI INTENSE OUD EDP</p>
                      <a href="">Shop Now</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="service main__padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="service__wrapper">
                <div className="ser__img">
                  <img src={deli} className="ser__image" />
                </div>
                <p className="ser__h">FREE AND FAST DELIVERY</p>
                <p className="main__p">
                  Free delivery for all orders over $140
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="service__wrapper">
                <div className="ser__img">
                  <img src={cus__ser} className="ser__image" />
                </div>
                <p className="ser__h">FREE AND FAST DELIVERY</p>
                <p className="main__p">
                  Free delivery for all orders over $140
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="service__wrapper">
                <div className="ser__img">
                  <img src={mon__back} className="ser__image" />
                </div>
                <p className="ser__h">FREE AND FAST DELIVERY</p>
                <p className="main__p">
                  Free delivery for all orders over $140
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="top__btn">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="scroll__to__top"
        >
          <i className="ri-arrow-up-line"></i>
        </button>
      </div>
    </>
  );
};

export default Home;
