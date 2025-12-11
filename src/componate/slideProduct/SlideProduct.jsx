/* eslint-disable react-hooks/exhaustive-deps */
import Product from "./Product";
// eslint-disable-next-line no-unused-vars
import React, { useEffect, useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Navigation } from "swiper/modules";
import "./sliderProduct.css";
import SlideProductLouding from "./SlideProductLouding";

function SlideProduct({title}) {
  const [productsArr, setProductsArr] = useState([]);
  const [louding, setLouding] = useState(true);
  useEffect(() => {
    const fetchCategory = async () =>{
      try {
        const response = await fetch(
          `https://dummyjson.com/products/category/${title.replace(" ", "-")}`
        )
        const data = await response.json()
        setProductsArr(data.products);
      } catch (error) {
        console.error(error);
      } finally {
        setLouding(false);
      }
    }
    fetchCategory();
    
  }, [title]);
  if (louding) return <SlideProductLouding />
  return (
    <div className="slide-product slide">
      <div className="container">
        <div className="top-product">
          <h2>{title}</h2>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deleniti,
            aliquid!
          </p>
        </div>
        <Swiper
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          slidesPerView={5}
          loop
          navigation={true}
          modules={[Navigation, Autoplay]}
          className="mySwiper"
          breakpoints={{
            1430: {
              slidesPerView: 5,
              spaceBetween: 20,
            },
            1200: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
            800: {
              slidesPerView: 3,
              spaceBetwee: 15,
            },
            0: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
          }}
        >
          {productsArr.map((product) => {
            return (
              <SwiperSlide key={product.id}>
                  <Product
                    product = {product}
                  />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
}

export default SlideProduct;