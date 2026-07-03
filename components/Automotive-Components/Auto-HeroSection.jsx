import React from "react";
import bikeImage from "@/public/images/ps-img-bike.png";
import { useRouter } from "next/router";
import Link from "next/link";

function AutoHeroSection({ heading1, heading2, heading3, buttonText1 }) {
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
                    d="M3.33398 9.16663H5.33398M1.33398 6.49996L2.66732 7.16663L3.51441 4.62534C3.68926 4.10079 3.77669 3.83852 3.93884 3.64461C4.08204 3.47338 4.26593 3.34084 4.47366 3.25914C4.70889 3.16663 4.98535 3.16663 5.53827 3.16663H10.463C11.016 3.16663 11.2924 3.16663 11.5276 3.25914C11.7354 3.34084 11.9193 3.47338 12.0625 3.64461C12.2246 3.83852 12.312 4.10079 12.4869 4.62534L13.334 7.16663L14.6673 6.49996M10.6673 9.16663H12.6673M4.53398 7.16663H11.4673C12.5874 7.16663 13.1475 7.16663 13.5753 7.38461C13.9516 7.57636 14.2576 7.88232 14.4493 8.25864C14.6673 8.68647 14.6673 9.24652 14.6673 10.3666V12.1666C14.6673 12.4764 14.6673 12.6313 14.6417 12.7601C14.5365 13.289 14.123 13.7025 13.5941 13.8077C13.4653 13.8333 13.3104 13.8333 13.0007 13.8333H12.6673C11.9309 13.8333 11.334 13.2363 11.334 12.5C11.334 12.3159 11.1847 12.1666 11.0007 12.1666H5.00065C4.81656 12.1666 4.66732 12.3159 4.66732 12.5C4.66732 13.2363 4.07036 13.8333 3.33398 13.8333H3.00065C2.69088 13.8333 2.536 13.8333 2.4072 13.8077C1.87828 13.7025 1.46481 13.289 1.3596 12.7601C1.33398 12.6313 1.33398 12.4764 1.33398 12.1666V10.3666C1.33398 9.24652 1.33398 8.68647 1.55197 8.25864C1.74372 7.88232 2.04968 7.57636 2.426 7.38461C2.85383 7.16663 3.41388 7.16663 4.53398 7.16663Z"
                    stroke="white"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div>
                  {heading1 && heading1 !== "" ? heading1 : "Automotive"}
                </div>
              </div>
            </div>
            <h1 className="w-full text-3xl md:text-5xl ps-top-heading text-center md:text-start">
              {heading2 && heading2 !== ""
                ? heading2
                : "Attention Automotive Suppliers, Offer Net 30, 60, and 90-Day Terms to Dealers and Buyers"}
            </h1>
            <h2 className="w-full text-center md:text-start ps-top-sub-heading">
              {heading3 && heading3 !== ""
                ? heading3
                : "Focus on delivering the best parts while Harvv ensures you get paid upfront for every invoice."}
            </h2>
            <div className="w-full text-center md:text-start ps-top-sub-heading">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="ps-top-hero-button w-full md:w-auto"
              >
                {buttonText1 && buttonText1 !== ""
                  ? buttonText1
                  : "Drive Payments Faster with Harvv"}
              </Link>
            </div>
          </div>
          <div className="w-full flex justify-center items-center flex-col">
            <img
              loading="lazy"
              src="https://b2bstorageharvv.blob.core.windows.net/harvv-images/auto-hero-img.png"
              alt="Image"
              className="object-contain h-full w-full md:h-[550px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default AutoHeroSection;
