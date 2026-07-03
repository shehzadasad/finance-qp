import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function CPGHeroSection({ heading1, heading2, heading3, buttonText1 }) {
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
                    d="M15.0921 4.54406L8.22384 1.10981C8.15438 1.07516 8.07783 1.05713 8.00021 1.05713C7.9226 1.05713 7.84604 1.07516 7.77659 1.10981L0.908086 4.54406C0.825091 4.58565 0.7553 4.64951 0.706515 4.72849C0.65773 4.80748 0.631873 4.89847 0.631836 4.99131V12.1583C0.631799 12.2527 0.658473 12.3451 0.708774 12.425C0.759075 12.5048 0.830949 12.5688 0.916086 12.6096L7.78434 15.8946C7.85171 15.9267 7.92543 15.9434 8.00009 15.9434C8.07475 15.9434 8.14846 15.9267 8.21584 15.8946L15.0841 12.6096C15.1692 12.5688 15.2411 12.5048 15.2914 12.425C15.3417 12.3451 15.3684 12.2527 15.3683 12.1583V4.99131C15.3683 4.80206 15.2613 4.62881 15.0921 4.54406ZM8.00009 2.11606L13.7306 4.98131L11.7398 5.93331L5.92609 3.15306L8.00009 2.11606ZM8.00009 7.72181L2.26959 4.98131L4.79309 3.71956L10.5808 6.48756L8.00009 7.72181ZM8.50009 14.6498V8.59106L11.2328 7.28406V8.57456C11.2328 8.70717 11.2855 8.83434 11.3793 8.92811C11.4731 9.02188 11.6002 9.07456 11.7328 9.07456C11.8654 9.07456 11.9926 9.02188 12.0864 8.92811C12.1802 8.83434 12.2328 8.70717 12.2328 8.57456V6.80581L14.3683 5.78456V11.8431L8.50009 14.6498Z"
                    fill="white"
                  />
                </svg>
                <div>
                  {heading1 && heading1 !== ""
                    ? heading1
                    : "Consumer Packaged Goods"}
                </div>
              </div>
            </div>
            <h1 className="w-full text-3xl md:text-5xl ps-top-heading text-center md:text-start">
              {heading2 && heading2 !== ""
                ? heading2
                : "Attention CPG Distributors, Offer Net 30, 60, and 90-Day Terms to Retailers"}
            </h1>
            <h2 className="w-full text-center md:text-start ps-top-sub-heading">
              {heading3 && heading3 !== ""
                ? heading3
                : "Boost your sales with flexible terms and fast payments from Harvv"}
            </h2>
            <div className="w-full text-center md:text-start ps-top-sub-heading">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="ps-top-hero-button w-full md:w-auto"
              >
                {buttonText1 && buttonText1 !== ""
                  ? buttonText1
                  : "Package Profits with Harvv"}
              </Link>
            </div>
          </div>
          <div className="w-full flex justify-center items-center flex-col">
            <img
              loading="lazy"
              src="https://b2bstorageharvv.blob.core.windows.net/harvv-images/cpg-hero-image.png"
              alt="Image"
              className="object-contain h-full w-full md:h-[550px]"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default CPGHeroSection;
