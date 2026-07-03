import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function D2CHeroSection({ heading1, heading2, heading3, buttonText1 }) {
  const router = useRouter();
  return (
    <>
      {/* Hero Section */}

      <div className="w-full flex justify-center items-center mt-3 px-2 lg:px-4 pb-2 lg:pb-4">
        <div
          style={{
            borderRadius: "16px",
            backgroundImage: `url('https://b2bstorageharvv.blob.core.windows.net/harvv-images/bg-industries-common.png')`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
          className="w-full gap-5 flex p-5 md:pt-[100px] md:pr-[40px] md:pb-[100px] md:pl-[40px] justify-center items-center flex-col md:flex-row"
        >
          <div className="w-full flex gap-5 md:gap-10 justify-center md:justify-start items-center flex-col">
            <div className="w-full flex justify-center md:justify-start items-center">
              <div className="flex justify-center items-center flex-row gap-2 ps-badge-wrapper">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="17"
                  viewBox="0 0 16 17"
                  fill="none"
                >
                  <path
                    d="M3.69934 6.17313L10.2848 2.65188L7.99609 1.49988L1.20584 4.91788L3.69934 6.17313ZM12.2848 3.65863L5.69934 7.17988L7.99609 8.33613L14.7863 4.91788L12.2848 3.65863ZM7.80859 8.66363L5.49609 7.49963V10.0571L4.49609 9.05038H3.49609V6.49288L0.996094 5.23463V12.0706L7.80859 15.4999V8.66363ZM8.18359 8.66363V15.4999L14.9961 12.0706V5.23463L8.18359 8.66363Z"
                    fill="white"
                  />
                </svg>
                <div>
                  {heading1 && heading1 !== ""
                    ? heading1
                    : "Direct-to-Consumer"}
                </div>
              </div>
            </div>
            <h1 className="w-full text-3xl md:text-5xl ps-top-heading text-center md:text-start">
              {heading2 && heading2 !== ""
                ? heading2
                : "Fueling D2C Brands Financial Solutions for Scaling Success"}
            </h1>
            <h2 className="w-full text-center md:text-start ps-top-sub-heading">
              {heading3 && heading3 !== ""
                ? heading3
                : "Empowering D2C Brands with Flexible Financing for Sustainable Growth"}
            </h2>
            <div className="w-full text-center md:text-start ps-top-sub-heading">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="ps-top-hero-button w-full md:w-auto"
              >
                {buttonText1 && buttonText1 !== ""
                  ? buttonText1
                  : "Scale Your Brand Today"}
              </Link>
            </div>
          </div>
          <div className="w-full flex justify-center items-center flex-col">
            <img
              loading="lazy"
              src="https://b2bstorageharvv.blob.core.windows.net/harvv-images/d2c-hero-img.png"
              alt="Image"
              className="object-contain h-full w-full md:h-[550px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default D2CHeroSection;
