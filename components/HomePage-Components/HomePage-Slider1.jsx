import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

function HomePageSlider1({ imagesArray }) {
  const images =
    imagesArray && imagesArray !== "" ? JSON.parse(imagesArray) : [];
  return (
    <div className="w-full hidden md:flex text-center mb-5 mt-3">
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
  );
}

export default HomePageSlider1;
