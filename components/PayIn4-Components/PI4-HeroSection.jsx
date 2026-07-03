import React from "react";
import Link from "next/link";
import qb_Logo from "@/public/images/quickBooks_logo.png";

function PI4HeroSection({
  heading1,
  heading2,
  heading3,
  buttonText1,
  buttonText2,
}) {
  return (
    <>
      {/* Hero Section */}

      <div className="w-full flex justify-center items-center mt-3 px-2 lg:px-4 pb-2 lg:pb-4">
        <div
          style={{
            borderRadius: "16px",
            backgroundImage: `url('https://b2bstorageharvv.blob.core.windows.net/harvv-images/pay-in-4/pi4-hero-bg.png')`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
          className="w-full gap-10 md:gap-20 flex p-5 md:pt-[96px] md:pr-[192px] md:pb-[96px] md:pl-[192px] justify-center items-center flex-col"
        >
          <div className="w-full flex gap-5 justify-center items-center flex-col">
            <div className="w-full ps-top-heading text-center">
              <span className="pi4-hero-heading1">
                {heading1 && heading1 !== ""
                  ? heading1
                  : "Split Business Invoice"}
              </span>
              <span className="pi4-hero-heading2">
                {" "}
                {heading2 && heading2 !== ""
                  ? heading2
                  : "Payment Into 4 Easy Installments"}
              </span>
            </div>
            <h2 className="w-full text-center pi4-hero-heading3">
              {heading3 && heading3 !== ""
                ? heading3
                : "Get your vendors paid immediately while managing cash flow - no personal guarantee required"}
            </h2>
            <div className="w-full mt-5 text-center flex justify-center items-center md:flex-row flex-col gap-3">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="pi4-button-1 w-full md:w-auto"
              >
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="21"
                    viewBox="0 0 15 21"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_10558_26908)">
                      <path
                        d="M2.42383 2.9526V13.1163L5.52405 10.9232L12.5777 6.02137L12.5771 5.70786L9.47684 3.55337V4.42003L5.52405 7.16699V0.808594L2.42383 2.9526Z"
                        fill="white"
                      />
                      <path
                        d="M12.5777 18.6646V8.5009L9.47745 10.694L2.42383 15.5958L2.42443 15.9093L5.52466 18.0638V17.1972L9.47745 14.4502V20.8086L12.5777 18.6646Z"
                        fill="white"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_10558_26908">
                        <rect
                          width="15"
                          height="20"
                          fill="white"
                          transform="translate(0 0.808594)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div>
                  {buttonText1 && buttonText1 !== ""
                    ? buttonText1
                    : "Sign Up With Harvv"}
                </div>
              </Link>
              <Link
                href={"https://b2b.harvv.com/register/as/merchant"}
                className="pi4-button-2 w-full md:w-auto"
              >
                <img
                  loading="lazy"
                  src={qb_Logo.src}
                  alt="Image"
                  style={{ height: "20px", width: "20px" }}
                />
                <div>
                  {buttonText2 && buttonText2 !== ""
                    ? buttonText2
                    : "Sign up With QuickBooks"}
                </div>
              </Link>
            </div>
          </div>
          <div className="w-full flex justify-center items-center flex-col">
            <img
              loading="lazy"
              src="https://b2bstorageharvv.blob.core.windows.net/harvv-images/pay-in-4/pi4-progress-bar-hero-section.png"
              alt="Image"
              className="object-contain h-20 w-auto"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default PI4HeroSection;
