import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function HospHeroSection({ heading1, heading2, heading3, buttonText1 }) {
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
                  <path d="M7 11.9999H9V15.4999H7V11.9999Z" fill="white" />
                  <path
                    d="M14.5 14.4999H13.5V4.49988C13.5 4.19988 13.3 3.99988 13 3.99988H12.5V1.99988C12.5 1.69988 12.3 1.49988 12 1.49988H4C3.7 1.49988 3.5 1.69988 3.5 1.99988V3.99988H3C2.7 3.99988 2.5 4.19988 2.5 4.49988V14.4999H1.5C1.2 14.4999 1 14.6999 1 14.9999C1 15.2999 1.2 15.4999 1.5 15.4999H6V11.4999C6 11.1999 6.2 10.9999 6.5 10.9999H9.5C9.8 10.9999 10 11.1999 10 11.4999V15.4999H14.5C14.8 15.4999 15 15.2999 15 14.9999C15 14.6999 14.8 14.4999 14.5 14.4999ZM11 5.49988C11.3 5.49988 11.5 5.69988 11.5 5.99988V6.99988C11.5 7.29988 11.3 7.49988 11 7.49988C10.7 7.49988 10.5 7.29988 10.5 6.99988V5.99988C10.5 5.69988 10.7 5.49988 11 5.49988ZM5 12.9999C5 13.2999 4.8 13.4999 4.5 13.4999C4.2 13.4999 4 13.2999 4 12.9999V11.9999C4 11.6999 4.2 11.4999 4.5 11.4999C4.8 11.4999 5 11.6999 5 11.9999V12.9999ZM5.5 9.99988C5.5 10.2999 5.3 10.4999 5 10.4999C4.7 10.4999 4.5 10.2999 4.5 9.99988V8.99988C4.5 8.69988 4.7 8.49988 5 8.49988C5.3 8.49988 5.5 8.69988 5.5 8.99988V9.99988ZM5.5 6.99988C5.5 7.29988 5.3 7.49988 5 7.49988C4.7 7.49988 4.5 7.29988 4.5 6.99988V5.99988C4.5 5.69988 4.7 5.49988 5 5.49988C5.3 5.49988 5.5 5.69988 5.5 5.99988V6.99988ZM6 4.99988C5.7 4.99988 5.5 4.79988 5.5 4.49988V3.49988C5.5 3.19988 5.7 2.99988 6 2.99988C6.3 2.99988 6.5 3.19988 6.5 3.49988V4.49988C6.5 4.79988 6.3 4.99988 6 4.99988ZM7.5 9.99988C7.5 10.2999 7.3 10.4999 7 10.4999C6.7 10.4999 6.5 10.2999 6.5 9.99988V8.99988C6.5 8.69988 6.7 8.49988 7 8.49988C7.3 8.49988 7.5 8.69988 7.5 8.99988V9.99988ZM7.5 6.99988C7.5 7.29988 7.3 7.49988 7 7.49988C6.7 7.49988 6.5 7.29988 6.5 6.99988V5.99988C6.5 5.69988 6.7 5.49988 7 5.49988C7.3 5.49988 7.5 5.69988 7.5 5.99988V6.99988ZM8 4.99988C7.7 4.99988 7.5 4.79988 7.5 4.49988V3.49988C7.5 3.19988 7.7 2.99988 8 2.99988C8.3 2.99988 8.5 3.19988 8.5 3.49988V4.49988C8.5 4.79988 8.3 4.99988 8 4.99988ZM9.5 9.99988C9.5 10.2999 9.3 10.4999 9 10.4999C8.7 10.4999 8.5 10.2999 8.5 9.99988V8.99988C8.5 8.69988 8.7 8.49988 9 8.49988C9.3 8.49988 9.5 8.69988 9.5 8.99988V9.99988ZM9.5 6.99988C9.5 7.29988 9.3 7.49988 9 7.49988C8.7 7.49988 8.5 7.29988 8.5 6.99988V5.99988C8.5 5.69988 8.7 5.49988 9 5.49988C9.3 5.49988 9.5 5.69988 9.5 5.99988V6.99988ZM10 4.99988C9.7 4.99988 9.5 4.79988 9.5 4.49988V3.49988C9.5 3.19988 9.7 2.99988 10 2.99988C10.3 2.99988 10.5 3.19988 10.5 3.49988V4.49988C10.5 4.79988 10.3 4.99988 10 4.99988ZM10.5 9.99988V8.99988C10.5 8.69988 10.7 8.49988 11 8.49988C11.3 8.49988 11.5 8.69988 11.5 8.99988V9.99988C11.5 10.2999 11.3 10.4999 11 10.4999C10.7 10.4999 10.5 10.2999 10.5 9.99988ZM12 12.9999C12 13.2999 11.8 13.4999 11.5 13.4999C11.2 13.4999 11 13.2999 11 12.9999V11.9999C11 11.6999 11.2 11.4999 11.5 11.4999C11.8 11.4999 12 11.6999 12 11.9999V12.9999Z"
                    fill="white"
                  />
                </svg>
                <div>
                  {heading1 && heading1 !== "" ? heading1 : "Hospitality"}
                </div>
              </div>
            </div>
            <h1 className="w-full text-3xl md:text-5xl ps-top-heading text-center md:text-start">
              {heading2 && heading2 !== ""
                ? heading2
                : "Empowering Hospitality: Flexible Financing to Elevate Guest Experiences"}
            </h1>
            <h2 className="w-full text-center md:text-start ps-top-sub-heading">
              {heading3 && heading3 !== ""
                ? heading3
                : "Flexible Financing Solutions to Keep Your Hospitality Business Thriving Year-Round"}
            </h2>
            <div className="w-full text-center md:text-start ps-top-sub-heading">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="ps-top-hero-button w-full md:w-auto"
              >
                {buttonText1 && buttonText1 !== ""
                  ? buttonText1
                  : "Boost Your Hospitality Business"}
              </Link>
            </div>
          </div>
          <div className="w-full flex justify-center items-center flex-col">
            <img
              loading="lazy"
              src="https://b2bstorageharvv.blob.core.windows.net/harvv-images/hosp-hero-img.png"
              alt="Image"
              className="object-contain h-full w-full md:h-[550px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default HospHeroSection;
