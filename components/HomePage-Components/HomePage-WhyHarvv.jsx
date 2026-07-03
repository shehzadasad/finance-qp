import React, { useState, useEffect } from "react";
import { useMediaQuery } from "react-responsive";

function HomePageWhyHarvv({ coloredHeading, simpleHeading, services }) {
  const isXLarge = useMediaQuery({ query: "(min-width: 1280px)" });
  const isLarge = useMediaQuery({ query: "(min-width: 1024px)" });
  const isMedium = useMediaQuery({ query: "(min-width: 768px)" });
  const isSmall = useMediaQuery({ query: "(max-width: 767px)" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(0);

  useEffect(() => {
    setSlidesToShow(isXLarge ? 4.6 : isLarge ? 3 : isMedium ? 2 : 1);
  }, [isXLarge, isLarge, isMedium, isSmall]);

  const slides = services && services !== "" ? JSON.parse(services) : [];

  const slideCount = slides.length;
  const totalSlides = slideCount - slidesToShow;

  const canPrev = currentIndex > 0;
  const canNext = currentIndex < totalSlides;

  const nextSlide = () => {
    if (canNext) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }
  };

  const prevSlide = () => {
    if (canPrev) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
    }
  };
  return (
    <div className="w-full px-2 lg:px-4 pb-2 lg:pb-4">
      <div className="bg-[#F9FAFB] rounded-[16px] w-full">
        <div className="p-5 md:pt-0 md:pb-[48px] md:pl-[40px] md:pr-[40px] flex justify-center items-center flex-col w-full md:mt-8 mt-0 gap-4">
          <div className="w-full md:p-5 mt-2 md:mt-2 flex justify-center flex-col items-center">
            <div className="w-full flex justify-center items-center flex-col">
              <div className="w-full text-center il-industries-serve">
                <span className="harvv-clip">
                  {coloredHeading && coloredHeading !== ""
                    ? coloredHeading
                    : "We pride"}
                </span>{" "}
                {simpleHeading && simpleHeading !== ""
                  ? simpleHeading
                  : "ourselves in..."}
              </div>
            </div>
          </div>
          <div className="w-full flex justify-center items-center flex-col gap-4">
            <div className="w-full flex justify-center items-center gap-4 flex-col md:flex-row">
              {/* div 1 */}

              <div className="wc-card-wrapper il-card-wrapper border-[0.6px] border-[#EAECF0] bg-white h-96 w-full flex items-center justify-center flex-col">
                <div className="w-full h-full flex justify-center items-center flex-col">
                  <div className="w-full flex justify-center items-center flex-col">
                    <img
                      loading="lazy"
                      src={services && services !== "" && slides[0].bgSrc}
                      alt="Image"
                      className="h-56 object-contain"
                    />
                  </div>
                  <div className="w-full h-full flex justify-start items-center flex-col">
                    <div className="mb-2 w-full text-center md:text-start wc-card-heading">
                      {services && services !== "" && slides[0].heading}
                    </div>
                    <div className="mb-3 w-full text-center md:text-start wc-card-subHeading">
                      {services && services !== "" && slides[0].subHeading}
                    </div>
                  </div>
                </div>
              </div>

              {/* div 2 */}

              <div className="wc-card-wrapper il-card-wrapper border-[0.6px] border-[#EAECF0] bg-white h-96 w-full flex items-center justify-center flex-col">
                <div className="w-full h-full flex justify-center items-center flex-col">
                  <div className="w-full flex justify-center items-center flex-col">
                    <img
                      loading="lazy"
                      src={services && services !== "" && slides[1].bgSrc}
                      alt="Image"
                      className="h-56 object-contain"
                    />
                  </div>
                  <div className="w-full h-full flex justify-start items-center flex-col">
                    <div className="mb-2 w-full text-center md:text-start wc-card-heading">
                      {services && services !== "" && slides[1].heading}
                    </div>
                    <div className="mb-3 w-full text-center md:text-start wc-card-subHeading">
                      {services && services !== "" && slides[1].subHeading}
                    </div>
                  </div>
                </div>
              </div>

              {/* div 3 */}

              <div className="wc-card-wrapper il-card-wrapper border-[0.6px] border-[#EAECF0] bg-white h-96 w-full flex items-center justify-center flex-col">
                <div className="w-full h-full flex justify-center items-center flex-col">
                  <div className="w-full flex justify-center items-center flex-col">
                    <img
                      loading="lazy"
                      src={services && services !== "" && slides[2].bgSrc}
                      alt="Image"
                      className="h-56 object-contain"
                    />
                  </div>
                  <div className="w-full h-full flex justify-start items-center flex-col">
                    <div className="mb-2 w-full text-center md:text-start wc-card-heading">
                      {services && services !== "" && slides[2].heading}
                    </div>
                    <div className="mb-3 w-full text-center md:text-start wc-card-subHeading">
                      {services && services !== "" && slides[2].subHeading}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full flex justify-center items-center gap-4 flex-col md:flex-row">
              {/* div 4 */}

              <div className="wc-card-wrapper il-card-wrapper border-[0.6px] border-[#EAECF0] bg-white h-96 w-full flex items-center justify-center flex-col">
                <div className="w-full h-full flex justify-center items-center flex-col">
                  <div className="w-full flex justify-center items-center flex-col">
                    <img
                      loading="lazy"
                      src={services && services !== "" && slides[3].bgSrc}
                      alt="Image"
                      className="h-56 object-contain"
                    />
                  </div>
                  <div className="w-full h-full flex justify-start items-center flex-col">
                    <div className="mb-2 w-full text-center md:text-start wc-card-heading">
                      {services && services !== "" && slides[3].heading}
                    </div>
                    <div className="mb-3 w-full text-center md:text-start wc-card-subHeading">
                      {services && services !== "" && slides[3].subHeading}
                    </div>
                  </div>
                </div>
              </div>

              {/* div 5 */}

              <div className="wc-card-wrapper il-card-wrapper border-[0.6px] border-[#EAECF0] bg-white h-96 w-full flex items-center justify-center flex-col">
                <div className="w-full h-full flex justify-center items-center flex-col">
                  <div className="w-full flex justify-center items-center flex-col">
                    <img
                      loading="lazy"
                      src={services && services !== "" && slides[4].bgSrc}
                      alt="Image"
                      className="h-56 object-contain"
                    />
                  </div>
                  <div className="w-full h-full flex justify-start items-center flex-col">
                    <div className="mb-2 w-full text-center md:text-start wc-card-heading">
                      {services && services !== "" && slides[4].heading}
                    </div>
                    <div className="mb-3 w-full text-center md:text-start wc-card-subHeading">
                      {services && services !== "" && slides[4].subHeading}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePageWhyHarvv;
