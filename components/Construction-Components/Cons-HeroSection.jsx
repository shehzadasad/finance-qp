import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function ConsHeroSection({ heading1, heading2, heading3, buttonText1 }) {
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
                    d="M13.6673 5.83333V11.3C13.6673 12.4201 13.6673 12.9802 13.4493 13.408C13.2576 13.7843 12.9516 14.0903 12.5753 14.282C12.1475 14.5 11.5874 14.5 10.4673 14.5H5.53398C4.41388 14.5 3.85383 14.5 3.426 14.282C3.04968 14.0903 2.74372 13.7843 2.55197 13.408C2.33398 12.9802 2.33398 12.4201 2.33398 11.3V5.83333M2.40065 2.5H13.6007C13.974 2.5 14.1607 2.5 14.3033 2.57266C14.4288 2.63658 14.5307 2.73856 14.5947 2.86401C14.6673 3.00661 14.6673 3.1933 14.6673 3.56667V4.76667C14.6673 5.14004 14.6673 5.32672 14.5947 5.46933C14.5307 5.59477 14.4288 5.69676 14.3033 5.76067C14.1607 5.83333 13.974 5.83333 13.6007 5.83333H2.40065C2.02728 5.83333 1.8406 5.83333 1.69799 5.76067C1.57255 5.69676 1.47056 5.59477 1.40665 5.46933C1.33398 5.32672 1.33398 5.14004 1.33398 4.76667V3.56667C1.33398 3.1933 1.33398 3.00661 1.40665 2.86401C1.47056 2.73856 1.57255 2.63658 1.69799 2.57266C1.8406 2.5 2.02728 2.5 2.40065 2.5ZM6.40065 8.16667H9.60065C9.97402 8.16667 10.1607 8.16667 10.3033 8.23933C10.4288 8.30324 10.5307 8.40523 10.5947 8.53067C10.6673 8.67328 10.6673 8.85997 10.6673 9.23333V9.76667C10.6673 10.14 10.6673 10.3267 10.5947 10.4693C10.5307 10.5948 10.4288 10.6968 10.3033 10.7607C10.1607 10.8333 9.97402 10.8333 9.60065 10.8333H6.40065C6.02728 10.8333 5.8406 10.8333 5.69799 10.7607C5.57255 10.6968 5.47056 10.5948 5.40665 10.4693C5.33398 10.3267 5.33398 10.14 5.33398 9.76667V9.23333C5.33398 8.85997 5.33398 8.67328 5.40665 8.53067C5.47056 8.40523 5.57255 8.30324 5.69799 8.23933C5.8406 8.16667 6.02728 8.16667 6.40065 8.16667Z"
                    stroke="white"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div>
                  {heading1 && heading1 !== "" ? heading1 : "Construction"}
                </div>
              </div>
            </div>
            <h1 className="w-full text-3xl md:text-5xl ps-top-heading text-center md:text-start">
              {heading2 && heading2 !== ""
                ? heading2
                : "Attention Raw Materials Suppliers, Offer Net 30, 60, and 90-Day Terms to Builders"}
            </h1>
            <h2 className="w-full text-center md:text-start ps-top-sub-heading">
              {heading3 && heading3 !== ""
                ? heading3
                : "Stay competitive with flexible payment solutions while Harvv takes care of the cash flow."}
            </h2>
            <div className="w-full text-center md:text-start ps-top-sub-heading">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="ps-top-hero-button w-full md:w-auto"
              >
                {buttonText1 && buttonText1 !== ""
                  ? buttonText1
                  : "Lay the Groundwork for Success"}
              </Link>
            </div>
          </div>
          <div className="w-full flex justify-center items-center flex-col">
            <img
              loading="lazy"
              src="https://b2bstorageharvv.blob.core.windows.net/harvv-images/cons-hero-image.png"
              alt="Image"
              className="object-contain h-full w-full md:h-[550px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default ConsHeroSection;
