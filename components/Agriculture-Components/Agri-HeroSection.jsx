import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function AgriHeroSection({ heading1, heading2, heading3, buttonText1 }) {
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
                  height="14"
                  viewBox="0 0 16 14"
                  fill="none"
                >
                  <path
                    d="M7.58297 7.44235L5.14344 5.00282C5.02781 4.8872 5.02781 4.69972 5.14344 4.58407C5.25906 4.46845 5.44657 4.46845 5.56219 4.58407L8.01033 7.03222C7.85564 3.90372 5.26191 1.40606 2.0957 1.40606V1.53635C2.0957 4.65554 4.51978 7.219 7.58297 7.44235ZM11.6365 4.28797C11.7521 4.17235 11.9396 4.17235 12.0553 4.28797C12.1709 4.40361 12.1709 4.5911 12.0553 4.70672L9.30363 7.45838H9.77319C13.0386 7.45838 15.6952 4.80177 15.6952 1.53635V0.5H14.8069C11.5415 0.5 8.88489 3.15661 8.88489 6.42203V7.03963L11.6365 4.28797Z"
                    fill="white"
                  />
                  <path
                    d="M14.7183 6.84283L12.0553 9.50584C11.8776 9.99248 11.4354 10.3588 10.8789 10.4744L7.33739 11.5073C7.17751 11.554 7.00989 11.4595 6.9678 11.2971C6.92713 11.1402 7.02789 10.9807 7.18352 10.9353L10.7248 9.90242L10.7511 9.89603C11.2024 9.80522 11.4418 9.50449 11.5154 9.25313C11.5763 9.04491 11.5361 8.8468 11.4077 8.72312C11.1885 8.51187 10.7345 8.50002 10.1621 8.69064C10.149 8.69503 10.1356 8.69852 10.122 8.7011L7.7532 9.14525C7.70588 9.15411 7.65711 9.15131 7.61112 9.13708C7.56513 9.12285 7.5233 9.09762 7.48925 9.06358C5.74054 7.3149 3.62676 7.42284 1.68988 9.35969C1.66238 9.38719 1.62974 9.409 1.59382 9.42389C1.55789 9.43877 1.51939 9.44643 1.4805 9.44644H0.222138C0.0994575 9.44644 0 9.54589 0 9.66857V12.4814C0 12.6041 0.0994521 12.7035 0.222138 12.7035H2.07271C2.09642 12.7035 2.12019 12.7064 2.14322 12.7121C6.70182 13.8248 9.76105 13.6539 11.4953 12.1894L15.7801 7.90459C15.9669 7.71782 16.0431 7.44992 15.976 7.18042C15.9608 7.11973 15.9372 7.06146 15.9059 7.00731C15.6458 6.55773 15.0583 6.5029 14.7183 6.84283Z"
                    fill="white"
                  />
                </svg>
                <div>
                  {heading1 && heading1 !== "" ? heading1 : "Agriculture"}
                </div>
              </div>
            </div>
            <h1 className="w-full text-3xl md:text-5xl ps-top-heading text-center md:text-start">
              {heading2 && heading2 !== ""
                ? heading2
                : "Attention Agriculture Suppliers, Offer Net 30, 60, and 90-Day Terms to Buyers"}
            </h1>
            <h2 className="w-full text-center md:text-start ps-top-sub-heading">
              {heading3 && heading3 !== ""
                ? heading3
                : "Harvest the benefits of faster payments with Harvv while offering better terms to your buyers"}
            </h2>
            <div className="w-full text-center md:text-start ps-top-sub-heading">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="ps-top-hero-button w-full md:w-auto"
              >
                {buttonText1 && buttonText1 !== ""
                  ? buttonText1
                  : "Harvest More, Worry Less"}
              </Link>
            </div>
          </div>
          <div className="w-full flex justify-center items-center flex-col">
            <img
              loading="lazy"
              src="https://b2bstorageharvv.blob.core.windows.net/harvv-images/agri-hero-img.png"
              alt="Image"
              className="object-contain h-full w-full md:h-[550px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default AgriHeroSection;
