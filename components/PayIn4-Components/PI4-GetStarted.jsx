import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function PI4GetStarted({ optionsArray, buttonText }) {
  const router = useRouter();
  const options_array =
    optionsArray && optionsArray !== "" ? JSON.parse(optionsArray) : [];
  return (
    <>
      {/* Why choose us Section */}

      <div className="w-full px-2 lg:px-4 pb-2 lg:pb-4">
        <div className="w-full bg-[#FFF] rounded-[16px]">
          <div className="p-5 md:pt-[48px] md:pb-[48px] md:pl-[40px] md:pr-[40px] flex justify-center items-center gap-10 md:gap-16 flex-col w-full">
            <div className="w-full gap-3 flex justify-center items-center flex-col md:flex-row">
              <div className="w-full flex gap-y-5 md:gap-y-10 justify-center items-center flex-wrap">
                {options_array.map((item) => (
                  <div className="w-full md:w-1/2 gap-3 flex justify-center items-center flex-col">
                    <img
                      src={item.imageURL}
                      alt="Image"
                      loading="lazy"
                      style={{ height: "40px", width: "40px" }}
                    />
                    <div className="w-full text-center pi4-gs-heading">
                      {item.heading}
                    </div>
                    <div className="w-full text-center pi4-gs-sub-heading">
                      {item.subHeading}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full flex justify-center items-center mt-3 mb-3 md:mt-0 md:mb-0">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="il-view-all-button text-center w-full md:w-auto"
              >
                {buttonText && buttonText !== ""
                  ? buttonText
                  : "Get Started Now"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PI4GetStarted;
