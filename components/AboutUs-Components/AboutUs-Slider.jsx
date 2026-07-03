import React from "react";
import Head from "next/head";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

function AboutUsSlider({ heading, imagesArray }) {
  const images =
    imagesArray && imagesArray !== "" ? JSON.parse(imagesArray) : [];
  return (
    <>
      <div className="w-full hidden md:flex justify-center mb-8 items-center">
        <div className="w-full text-center au-streamlining-heading">
          {heading && heading !== "" ? heading : "Streamlining Cash Flow For"}
        </div>
      </div>

      {/* Streamlining Cash Flow For Slider/Carousal */}

      <div className="w-full hidden md:flex text-center mb-5">
        <div className="w-full hidden md:flex text-center mt-3">
          <Swiper
            spaceBetween={50}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            slidesPerView={6}
            loop={true}
            modules={[Autoplay]}
          >
            {images.map((item) => (
              <SwiperSlide
                style={{
                  display: "inline-flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "row",
                }}
              >
                <img
                  loading="lazy"
                  src={item}
                  alt="Image"
                  style={{
                    height: "24pt",
                  }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </>
  );
}

export default AboutUsSlider;
