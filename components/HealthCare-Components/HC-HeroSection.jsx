import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function HealthCareHeroSection({ heading1, heading2, heading3, buttonText1 }) {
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
                    d="M2 5.7C2 4.5799 2 4.01984 2.21799 3.59202C2.40973 3.21569 2.71569 2.90973 3.09202 2.71799C3.51984 2.5 4.0799 2.5 5.2 2.5H10.8C11.9201 2.5 12.4802 2.5 12.908 2.71799C13.2843 2.90973 13.5903 3.21569 13.782 3.59202C14 4.01984 14 4.5799 14 5.7V11.3C14 12.4201 14 12.9802 13.782 13.408C13.5903 13.7843 13.2843 14.0903 12.908 14.282C12.4802 14.5 11.9201 14.5 10.8 14.5H5.2C4.0799 14.5 3.51984 14.5 3.09202 14.282C2.71569 14.0903 2.40973 13.7843 2.21799 13.408C2 12.9802 2 12.4201 2 11.3V5.7Z"
                    stroke="white"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M9.22222 5.36667C9.22222 5.17998 9.22222 5.08664 9.18589 5.01534C9.15393 4.95262 9.10294 4.90162 9.04022 4.86966C8.96892 4.83333 8.87557 4.83333 8.68889 4.83333H7.31111C7.12443 4.83333 7.03109 4.83333 6.95978 4.86966C6.89706 4.90162 6.84607 4.95262 6.81411 5.01534C6.77778 5.08664 6.77778 5.17998 6.77778 5.36667V6.74444C6.77778 6.93113 6.77778 7.02447 6.74145 7.09577C6.70949 7.1585 6.6585 7.20949 6.59577 7.24145C6.52447 7.27778 6.43113 7.27778 6.24444 7.27778H4.86667C4.67998 7.27778 4.58664 7.27778 4.51534 7.31411C4.45262 7.34607 4.40162 7.39706 4.36966 7.45978C4.33333 7.53108 4.33333 7.62443 4.33333 7.81111V9.18889C4.33333 9.37557 4.33333 9.46892 4.36966 9.54022C4.40162 9.60294 4.45262 9.65393 4.51534 9.68589C4.58664 9.72222 4.67998 9.72222 4.86667 9.72222H6.24444C6.43113 9.72222 6.52447 9.72222 6.59577 9.75855C6.6585 9.79051 6.70949 9.84151 6.74145 9.90423C6.77778 9.97553 6.77778 10.0689 6.77778 10.2556V11.6333C6.77778 11.82 6.77778 11.9134 6.81411 11.9847C6.84607 12.0474 6.89706 12.0984 6.95978 12.1303C7.03109 12.1667 7.12443 12.1667 7.31111 12.1667H8.68889C8.87557 12.1667 8.96892 12.1667 9.04022 12.1303C9.10294 12.0984 9.15393 12.0474 9.18589 11.9847C9.22222 11.9134 9.22222 11.82 9.22222 11.6333V10.2556C9.22222 10.0689 9.22222 9.97553 9.25855 9.90423C9.29051 9.84151 9.34151 9.79051 9.40423 9.75855C9.47553 9.72222 9.56887 9.72222 9.75556 9.72222H11.1333C11.32 9.72222 11.4134 9.72222 11.4847 9.68589C11.5474 9.65393 11.5984 9.60294 11.6303 9.54022C11.6667 9.46892 11.6667 9.37557 11.6667 9.18889V7.81111C11.6667 7.62443 11.6667 7.53109 11.6303 7.45978C11.5984 7.39706 11.5474 7.34607 11.4847 7.31411C11.4134 7.27778 11.32 7.27778 11.1333 7.27778H9.75556C9.56887 7.27778 9.47553 7.27778 9.40423 7.24145C9.34151 7.20949 9.29051 7.1585 9.25855 7.09577C9.22222 7.02447 9.22222 6.93113 9.22222 6.74444V5.36667Z"
                    stroke="white"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div>
                  {heading1 && heading1 !== "" ? heading1 : "Healthcare"}
                </div>
              </div>
            </div>
            <h1 className="w-full text-3xl md:text-5xl ps-top-heading text-center md:text-start">
              {heading2 && heading2 !== ""
                ? heading2
                : "Attention Healthcare Providers, Offer Net 30, 60, and 90-Day Terms to Insurers and Institutions"}
            </h1>
            <h2 className="w-full text-center md:text-start ps-top-sub-heading">
              {heading3 && heading3 !== ""
                ? heading3
                : "Focus on patient care while Harvv ensures faster payments."}
            </h2>
            <div className="w-full text-center md:text-start ps-top-sub-heading">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="ps-top-hero-button w-full md:w-auto"
              >
                {buttonText1 && buttonText1 !== ""
                  ? buttonText1
                  : "Prescribe Financial Flexibility"}
              </Link>
            </div>
          </div>
          <div className="w-full flex justify-center items-center flex-col">
            <img
              loading="lazy"
              src="https://b2bstorageharvv.blob.core.windows.net/harvv-images/hc-hero-image.png"
              alt="Image"
              className="object-contain h-full w-full md:h-[550px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default HealthCareHeroSection;
