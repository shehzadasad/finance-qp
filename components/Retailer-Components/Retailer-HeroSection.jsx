import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function RetailerHeroSection({ heading1, heading2, heading3, buttonText1 }) {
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
                  <g clip-path="url(#clip0_9708_1049)">
                    <path
                      d="M1.33398 1.83337H2.20476C2.36877 1.83337 2.45078 1.83337 2.51677 1.86353C2.57493 1.89011 2.62422 1.93286 2.65875 1.98667C2.69794 2.04774 2.70954 2.12892 2.73273 2.29128L3.04827 4.50004M3.04827 4.50004L3.74953 9.65431C3.83852 10.3084 3.88302 10.6354 4.03938 10.8816C4.17717 11.0985 4.37471 11.271 4.60822 11.3783C4.87323 11.5 5.20328 11.5 5.86339 11.5H11.5686C12.197 11.5 12.5112 11.5 12.768 11.387C12.9944 11.2873 13.1886 11.1266 13.3288 10.9229C13.4879 10.6918 13.5467 10.3831 13.6643 9.76588L14.5467 5.13317C14.5881 4.91591 14.6088 4.80728 14.5788 4.72237C14.5525 4.64789 14.5006 4.58516 14.4324 4.54539C14.3545 4.50004 14.244 4.50004 14.0228 4.50004H3.04827ZM6.66732 14.5C6.66732 14.8682 6.36884 15.1667 6.00065 15.1667C5.63246 15.1667 5.33398 14.8682 5.33398 14.5C5.33398 14.1319 5.63246 13.8334 6.00065 13.8334C6.36884 13.8334 6.66732 14.1319 6.66732 14.5ZM12.0007 14.5C12.0007 14.8682 11.7022 15.1667 11.334 15.1667C10.9658 15.1667 10.6673 14.8682 10.6673 14.5C10.6673 14.1319 10.9658 13.8334 11.334 13.8334C11.7022 13.8334 12.0007 14.1319 12.0007 14.5Z"
                      stroke="white"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_9708_1049">
                      <rect
                        width="16"
                        height="16"
                        fill="white"
                        transform="translate(0 0.5)"
                      />
                    </clipPath>
                  </defs>
                </svg>
                <div>{heading1 && heading1 !== "" ? heading1 : "Retailer"}</div>
              </div>
            </div>
            <h1 className="w-full text-3xl md:text-5xl ps-top-heading text-center md:text-start">
              {heading2 && heading2 !== ""
                ? heading2
                : "Attention Retailers, Offer Net 30, 60, and 90-Day Terms to Your Suppliers."}
            </h1>
            <h2 className="w-full text-center md:text-start ps-top-sub-heading">
              {heading3 && heading3 !== ""
                ? heading3
                : "Grow your retail business by offering better terms with Harvv’s net terms and get instant payment yourself."}
            </h2>
            <div className="w-full text-center md:text-start ps-top-sub-heading">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="ps-top-hero-button w-full md:w-auto"
              >
                {buttonText1 && buttonText1 !== ""
                  ? buttonText1
                  : "Keep Your Shelves Stocked, Not Your Invoices"}
              </Link>
            </div>
          </div>
          <div className="w-full flex justify-center items-center flex-col">
            <img
              loading="lazy"
              src="https://b2bstorageharvv.blob.core.windows.net/harvv-images/retailer-hero-img.png"
              alt="Image"
              className="object-contain h-full w-full md:h-[550px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default RetailerHeroSection;
