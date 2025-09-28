import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs, EffectFade } from "swiper/modules";

import type { Swiper as SwiperClass } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/free-mode";

import g__1 from "../assest/g__1.webp";
import g__2 from "../assest/g__2.webp";
import g__3 from "../assest/g__3.webp";
import g__4 from "../assest/g__4.webp";
import g__5 from "../assest/g__5.webp";
import i__d from "../assest/icon_delivery.webp";
import i__r from "../assest/icon_return.webp";
import jkt from "../assest/jack.webp";

import { Link } from "react-router";

import "../stylesheet/Cart.css";

const Cart = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const [count, setCount] = useState(0);

  function Add() {
    setCount(count + 1);
  }
  function Sub() {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  }
  return (
    <>
      <section className="data main__padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="da__ta">
                <Link to="" className="da__ta__link">
                  Account
                </Link>
                <span className="data__slash">/</span>
                <Link to="" className="da__ta__link">
                  Gaming
                </Link>
                <span className="data__slash">/</span>
                <Link to="" className="da__ta__pro">
                  Havic HV G-92 Gamepad
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="product__data main__padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-7">
              <div className="swipper_wrapper thumb__swiper">
                {/* Thumbnails (Vertical Left Column) */}
                <div className="swiper__one ">
                  <Swiper
                    direction="vertical"
                    onSwiper={setThumbsSwiper}
                    spaceBetween={20}
                    slidesPerView={4}
                    watchSlidesProgress={true}
                    modules={[FreeMode, Thumbs]}
                    className="mySwiper"
                  >
                    <SwiperSlide>
                      <img className="swiper__images" src={g__1} />
                    </SwiperSlide>
                    <SwiperSlide>
                      <img className="swiper__images" src={g__2} />
                    </SwiperSlide>
                    <SwiperSlide>
                      <img className="swiper__images" src={g__3} />
                    </SwiperSlide>
                    <SwiperSlide>
                      <img className="swiper__images" src={g__4} />
                    </SwiperSlide>
                  </Swiper>
                </div>

                {/* Main Image Swiper */}
                <div className="swiper__two">
                  <Swiper
                    allowTouchMove={false}
                    simulateTouch={false}
                    effect="fade"
                    fadeEffect={{ crossFade: true }}
                    spaceBetween={10}
                    thumbs={{ swiper: thumbsSwiper }}
                    modules={[FreeMode, Thumbs, EffectFade]}
                    className="mySwiper2"
                  >
                    <SwiperSlide>
                      <div className="swiper-zoom-container">
                        <img src={g__1} />
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="swiper-zoom-container">
                        <img src={g__2} />
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="swiper-zoom-container">
                        <img src={g__3} />
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="swiper-zoom-container">
                        <img src={g__4} />
                      </div>
                    </SwiperSlide>
                  </Swiper>
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="full__wrap">
                <div className="product__data__wrapper">
                  <p className="prod__h">Havic HV G-92 Gamepad</p>
                  <div className="rate_data">
                    <div className="r__stars">
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                      <i className="ri-star-fill"></i>
                    </div>
                    <p className="review">(150 Reviews)</p>
                    <p className="avalability">In Stock</p>
                  </div>
                  <div className="price">$192.00</div>
                  <div className="pro_data_bio">
                    PlayStation 5 Controller Skin High quality vinyl with air
                    channel adhesive for easy bubble free install & mess free
                    removal Pressure sensitive.
                  </div>
                </div>
                <div className="product__info">
                  <div className="colors">
                    <p className="color_text">Colours:</p>
                    <button className="color__1"></button>
                    <button className="color__2"></button>
                  </div>
                  <div className="sizes">
                    <p className="size__T">Size:</p>
                    <button className="v__sizes">XS</button>
                    <button className="v__sizes">S</button>
                    <button className="v__sizes">M</button>
                    <button className="v__sizes">L</button>
                    <button className="v__sizes">XL</button>
                  </div>
                  <div className="buy__count">
                    <div className="main__counter">
                      <button className="sub" onClick={Sub}>
                        -
                      </button>
                      <span className="counter__value">{count}</span>
                      <button className="add" onClick={Add}>
                        +
                      </button>
                    </div>
                    <div className="buy__btn">
                      <button className="d__btn">View All</button>
                    </div>
                    <div className="favorite">
                      <button>
                        <i className="ri-heart-3-line"></i>
                      </button>
                    </div>
                  </div>
                  <div className="extra__info">
                    <div className="box__info__one" id="border__b">
                      <div className="imag_icon">
                        <img src={i__d} />
                      </div>
                      <div className="i__content">
                        <p className="e_i_h">Free Delivery</p>
                        <a className="e__i__link" href="">
                          Enter your postal code for Delivery Availability
                        </a>
                      </div>
                    </div>
                    <div className="box__info__one">
                      <div className="imag_icon">
                        <img src={i__r} />
                      </div>
                      <div className="i__content">
                        <p className="e_i_h">Return Delivery</p>
                        <p className="e__i__link">
                          Free 30 Days Delivery Returns.<a href="">Details</a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="prod__data__cards__heading">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="box__h">
                <div className="box"> </div>
                <div className="all__box__headings">Related Item</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="prod__data__cards main__padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-3">
              <div className="card_wrapper">
                <div className="card__head">
                  <img className="card__img" src={jkt} />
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
                  <img className="card__img" src={jkt} />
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
                  <img className="card__img" src={jkt} />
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
                  <img className="card__img" src={jkt} />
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
          </div>
        </div>
      </section>

     
    </>
  );
};

export default Cart;
