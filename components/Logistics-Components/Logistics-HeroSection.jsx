import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function LogisticsHeroSection({ heading1, heading2, heading3, buttonText1 }) {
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
                    d="M15.5 12.1667H11V3C11 2.86739 10.9473 2.74021 10.8536 2.64645C10.7598 2.55268 10.6326 2.5 10.5 2.5C10.3674 2.5 10.2402 2.55268 10.1464 2.64645C10.0527 2.74021 10 2.86739 10 3V8.83333H9.31467L7.746 4.39C7.61955 4.03248 7.38546 3.72292 7.07591 3.50386C6.76636 3.2848 6.39655 3.167 6.01733 3.16667H3.83333C3.70073 3.16667 3.57355 3.21935 3.47978 3.31311C3.38601 3.40688 3.33333 3.53406 3.33333 3.66667V7.16667H1.83333C1.34721 7.16702 0.881101 7.36029 0.537361 7.70403C0.193621 8.04777 0.000353158 8.51388 0 9L0 12C0 12.6433 0.523333 13.1667 1.16667 13.1667H1.36733C1.522 13.9267 2.19533 14.5 3 14.5C3.80467 14.5 4.478 13.9267 4.63267 13.1667H6.03333C6.188 13.9267 6.86133 14.5 7.666 14.5C8.47067 14.5 9.144 13.9267 9.29867 13.1667H15.4993C15.6319 13.1668 15.7592 13.1142 15.853 13.0205C15.9468 12.9268 15.9996 12.7996 15.9997 12.667C15.9998 12.5344 15.9472 12.4072 15.8535 12.3133C15.7598 12.2195 15.6326 12.1668 15.5 12.1667ZM4.33333 4.16667H6.01733C6.37 4.16667 6.686 4.39 6.80333 4.72267L8.254 8.83333H5.16667C4.70733 8.83333 4.33333 8.45933 4.33333 8V7.66667V4.16667ZM3 13.5C2.82835 13.4923 2.66627 13.4187 2.54752 13.2945C2.42876 13.1704 2.36249 13.0052 2.36249 12.8333C2.36249 12.6615 2.42876 12.4963 2.54752 12.3721C2.66627 12.2479 2.82835 12.1743 3 12.1667C3.17165 12.1743 3.33373 12.2479 3.45248 12.3721C3.57124 12.4963 3.63751 12.6615 3.63751 12.8333C3.63751 13.0052 3.57124 13.1704 3.45248 13.2945C3.33373 13.4187 3.17165 13.4923 3 13.5ZM7.66667 13.5C7.49501 13.4923 7.33294 13.4187 7.21418 13.2945C7.09543 13.1704 7.02916 13.0052 7.02916 12.8333C7.02916 12.6615 7.09543 12.4963 7.21418 12.3721C7.33294 12.2479 7.49501 12.1743 7.66667 12.1667C7.83832 12.1743 8.0004 12.2479 8.11915 12.3721C8.2379 12.4963 8.30418 12.6615 8.30418 12.8333C8.30418 13.0052 8.2379 13.1704 8.11915 13.2945C8.0004 13.4187 7.83832 13.4923 7.66667 13.5Z"
                    fill="white"
                  />
                  <path
                    d="M14.5 7.83337V8.33337C14.5 8.46598 14.4473 8.59316 14.3536 8.68693C14.2598 8.7807 14.1326 8.83337 14 8.83337C13.8674 8.83337 13.7402 8.7807 13.6464 8.68693C13.5527 8.59316 13.5 8.46598 13.5 8.33337V7.83337H12.3333C12.2449 7.83337 12.1601 7.86849 12.0976 7.93101C12.0351 7.99352 12 8.0783 12 8.16671V10.8334C12 10.9218 12.0351 11.0066 12.0976 11.0691C12.1601 11.1316 12.2449 11.1667 12.3333 11.1667H15.6667C15.7551 11.1667 15.8399 11.1316 15.9024 11.0691C15.9649 11.0066 16 10.9218 16 10.8334V8.16671C16 8.0783 15.9649 7.99352 15.9024 7.93101C15.8399 7.86849 15.7551 7.83337 15.6667 7.83337H14.5ZM14.5 3.83337V4.33337C14.5 4.46598 14.4473 4.59316 14.3536 4.68693C14.2598 4.7807 14.1326 4.83337 14 4.83337C13.8674 4.83337 13.7402 4.7807 13.6464 4.68693C13.5527 4.59316 13.5 4.46598 13.5 4.33337V3.83337H12.3333C12.2449 3.83337 12.1601 3.86849 12.0976 3.93101C12.0351 3.99352 12 4.0783 12 4.16671V6.83337C12 6.92178 12.0351 7.00656 12.0976 7.06908C12.1601 7.13159 12.2449 7.16671 12.3333 7.16671H15.6667C15.7551 7.16671 15.8399 7.13159 15.9024 7.06908C15.9649 7.00656 16 6.92178 16 6.83337V4.16671C16 4.0783 15.9649 3.99352 15.9024 3.93101C15.8399 3.86849 15.7551 3.83337 15.6667 3.83337H14.5Z"
                    fill="white"
                  />
                </svg>
                <div>
                  {heading1 && heading1 !== "" ? heading1 : "Logistics"}
                </div>
              </div>
            </div>
            <h1 className="w-full text-3xl md:text-5xl ps-top-heading text-center md:text-start">
              {heading2 && heading2 !== ""
                ? heading2
                : "Accelerating Logistics Finance Solutions for Reliable Operations"}
            </h1>
            <h2 className="w-full text-center md:text-start ps-top-sub-heading">
              {heading3 && heading3 !== ""
                ? heading3
                : "Supporting Logistics Businesses with Reliable Cash Flow and Growth Opportunities"}
            </h2>
            <div className="w-full text-center md:text-start ps-top-sub-heading">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="ps-top-hero-button w-full md:w-auto"
              >
                {buttonText1 && buttonText1 !== ""
                  ? buttonText1
                  : "Optimize Your Operations"}
              </Link>
            </div>
          </div>
          <div className="w-full flex justify-center items-center flex-col">
            <img
              loading="lazy"
              src="https://b2bstorageharvv.blob.core.windows.net/harvv-images/log-hero-img.png"
              alt="Image"
              className="object-contain h-full w-full md:h-[550px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default LogisticsHeroSection;
