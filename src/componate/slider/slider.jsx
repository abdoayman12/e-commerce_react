import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Shop Now
// slider hero 1
// Introducing the new
// Microsoft Xbox
// 360 Controller

// Windows Xp/10/7/8 Ps3, Tv Box

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
// import required modules
import { Autoplay, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";
import img1 from "/src/img/banner_Hero1.jpg";
import img2 from "/src/img/banner_Hero2.jpg";
import img3 from "/src/img/banner_Hero3.jpg";

function Slider() {
  return (
    <div className="hero">
      <div className="container">
        <Swiper loop autoplay={{
            delay: 2500,
            disableOnInteraction: false,
        }} pagination={true} modules={[Pagination, Autoplay]} className="mySwiper">
          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>
                Microsoft Xbox <br /> 360 Controller
              </h3>
              <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
              <Link to={"/"} className="btn">
                Shop now
              </Link>
            </div>
            <img src={img1} alt="slider img" />
          </SwiperSlide>
          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>
                Microsoft Xbox <br /> 360 Controller
              </h3>
              <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
              <Link to={"/"} className="btn">
                Shop now
              </Link>
            </div>
            <img src={img2} alt="slider img" />
          </SwiperSlide>
          <SwiperSlide>
            <div className="content">
              <h4>Introducing the new</h4>
              <h3>
                Microsoft Xbox <br /> 360 Controller
              </h3>
              <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
              <Link to={"/"} className="btn">
                Shop now
              </Link>
            </div>
            <img src={img3} alt="slider img" />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}

export default Slider;
