import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function LogisticsWhyChooseUs({
  heading1,
  heading2,
  heading3,
  optionsArray,
  image1,
  image2,
  heading4,
  heading5,
  heading6,
  buttonText,
  heading7,
  heading8,
  optionsArray2,
  buttonText1,
  buttonText2,
}) {
  const router = useRouter();
  const options_array =
    optionsArray && optionsArray !== "" ? JSON.parse(optionsArray) : [];
  const options_array2 =
    optionsArray2 && optionsArray2 !== "" ? JSON.parse(optionsArray2) : [];
  return (
    <>
      {/* Why choose us Section */}

      <div className="w-full px-2 lg:px-4 pb-2 lg:pb-4">
        <div className="w-full">
          <div className="p-5 md:pt-[48px] md:pb-[48px] md:pl-[40px] md:pr-[40px] flex justify-center items-center flex-col w-full mt-3">
            <div className="w-full flex justify-center flex-row items-center">
              <div className="il-services-wrapper flex justify-center items-center flex-row">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="18"
                  viewBox="0 0 17 18"
                  fill="none"
                >
                  <path
                    d="M6.43873 6.87497C6.60526 6.40157 6.93396 6.00238 7.36661 5.74811C7.79926 5.49383 8.30794 5.40089 8.80256 5.48573C9.29717 5.57056 9.7458 5.82772 10.069 6.21164C10.3922 6.59556 10.5691 7.08147 10.5683 7.5833C10.5683 8.99997 8.44331 9.7083 8.44331 9.7083M8.5 12.5416H8.50708M2.125 6.12517V11.8748C2.125 12.1175 2.125 12.2388 2.16076 12.3471C2.1924 12.4428 2.24411 12.5307 2.31245 12.6049C2.38969 12.6887 2.49578 12.7476 2.70794 12.8655L7.9496 15.7775C8.15049 15.8891 8.25093 15.9449 8.3573 15.9668C8.45145 15.9862 8.54855 15.9862 8.64269 15.9668C8.74906 15.9449 8.84951 15.8891 9.05039 15.7775L14.2921 12.8655C14.5042 12.7476 14.6103 12.6887 14.6876 12.6049C14.7559 12.5307 14.8076 12.4428 14.8392 12.3471C14.875 12.2388 14.875 12.1175 14.875 11.8748V6.12517C14.875 5.88246 14.875 5.76111 14.8392 5.65288C14.8076 5.55713 14.7559 5.46924 14.6876 5.39508C14.6103 5.31126 14.5042 5.25232 14.2921 5.13446L9.05039 2.22242C8.84951 2.11082 8.74906 2.05501 8.64269 2.03314C8.54855 2.01378 8.45145 2.01378 8.3573 2.03314C8.25093 2.05501 8.15049 2.11082 7.9496 2.22242L2.70794 5.13446C2.49578 5.25233 2.38969 5.31126 2.31245 5.39508C2.24411 5.46924 2.1924 5.55713 2.16076 5.65288C2.125 5.76111 2.125 5.88246 2.125 6.12517Z"
                    stroke="#FF27A0"
                    stroke-width="1.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div className="il-services-heading ms-2">
                  {heading1 && heading1 !== "" ? heading1 : "Use Cases"}
                </div>
              </div>
            </div>
            <div className="w-full mt-2 md:mt-2 flex justify-center flex-row items-center">
              <div className="w-full flex justify-center items-center flex-col">
                <div className="w-full text-center il-industries-serve">
                  {heading2 && heading2 !== ""
                    ? heading2
                    : "How We Drive Logistics Forward"}
                </div>
              </div>
            </div>
            <div className="w-full mt-7 gap-3 flex justify-center items-center flex-col md:flex-row">
              <div className="w-full flex justify-center items-center flex-col">
                <img
                  loading="lazy"
                  src={image1}
                  alt="Image"
                  className="md:h-[434px] md:w-[394px]"
                />
              </div>
              <div className="w-full flex gap-3 md:gap-8 justify-center items-center flex-col">
                {options_array.map((item) => (
                  <div className="w-full gap-3 md:gap-5 flex justify-center items-center md:items-start flex-col md:flex-row">
                    <div>
                      <img
                        loading="lazy"
                        src={item.image}
                        alt="Image"
                        style={{ height: "48px", width: "50px" }}
                      />
                    </div>
                    <div className="w-full gap-1 flex justify-center md:justify-start items-center flex-col">
                      <div className="w-full ps-flash-heading text-center md:text-start">
                        {item.heading}
                      </div>
                      <div className="w-full ps-flash-sub-heading text-center md:text-start">
                        {item.subHeading}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex p-5 md:mt-8 md:pt-0 md:pl-[40px] md:pr-[40px] justify-center items-center flex-col w-full">
            <div className="w-full flex justify-center flex-row items-center">
              <div className="il-services-wrapper flex justify-center items-center flex-row">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="18"
                  viewBox="0 0 17 18"
                  fill="none"
                >
                  <path
                    d="M8.49935 11.125C6.15214 11.125 4.24935 9.22221 4.24935 6.875V2.93982C4.24935 2.64668 4.24935 2.50011 4.29207 2.38274C4.36368 2.18599 4.51867 2.031 4.71542 1.95939C4.83278 1.91667 4.97935 1.91667 5.2725 1.91667H11.7262C12.0193 1.91667 12.1659 1.91667 12.2833 1.95939C12.48 2.031 12.635 2.18599 12.7066 2.38274C12.7493 2.50011 12.7493 2.64668 12.7493 2.93982V6.87501C12.7493 9.22222 10.8466 11.125 8.49935 11.125ZM8.49935 11.125V13.25M12.7493 3.33334H14.5202C14.8502 3.33334 15.0152 3.33334 15.1454 3.38726C15.319 3.45915 15.4569 3.59704 15.5288 3.7706C15.5827 3.90078 15.5827 4.0658 15.5827 4.39584V4.75001C15.5827 5.40873 15.5827 5.7381 15.5103 6.00833C15.3138 6.74165 14.741 7.31444 14.0077 7.51093C13.7374 7.58334 13.4081 7.58334 12.7493 7.58334M4.24935 3.33334H2.47852C2.14847 3.33334 1.98345 3.33334 1.85328 3.38726C1.67972 3.45915 1.54183 3.59704 1.46993 3.7706C1.41602 3.90078 1.41602 4.0658 1.41602 4.39584V4.75001C1.41602 5.40873 1.41602 5.7381 1.48842 6.00833C1.68492 6.74165 2.2577 7.31444 2.99103 7.51093C3.26125 7.58334 3.59062 7.58334 4.24935 7.58334M5.2725 16.0833H11.7262C11.9001 16.0833 12.041 15.9424 12.041 15.7685C12.041 14.3776 10.9134 13.25 9.5225 13.25H7.4762C6.08526 13.25 4.95768 14.3776 4.95768 15.7685C4.95768 15.9424 5.09863 16.0833 5.2725 16.0833Z"
                    stroke="#FF27A0"
                    stroke-width="1.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div className="il-services-heading ms-2">Pain Points</div>
              </div>
            </div>
            <div className="si-ctc-heading mt-2 w-full text-center">
              {heading7 && heading7 !== ""
                ? heading7
                : "Challenges Logistics Brands Face"}
            </div>
            <div className="w-full mt-5 md:mt-8 flex justify-center items-center flex-col md:flex-row gap-3">
              {options_array2.map((item) => (
                <div className="w-full xl:h-60 si-ctc-wrapper flex justify-center md:justify-start items-center flex-col gap-3">
                  <div className="w-full flex justify-center md:justify-start items-center">
                    <img
                      loading="lazy"
                      src={item.imageUrl}
                      alt="Logo"
                      style={{
                        height: "40pt",
                      }}
                    />
                  </div>
                  <div className="w-full si-ctc-bottom-heading text-center md:text-start mt-2">
                    {item.heading}
                  </div>
                  <div className="w-full si-ctc-bottom-sub-heading text-center md:text-start">
                    {item.subHeading}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center items-center mt-3 px-2 lg:px-4 pb-2 lg:pb-3">
        <div className="w-full ps-tb-wrapper flex justify-center items-center flex-col">
          <div className="w-full ps-tb-div1-wrapper">
            <div className="w-full flex p-5 lg:pt-[80px] lg:pr-[64px] lg:pb-[80px] lg:pl-[64px] justify-center items-center flex-col ps-tb-div2-wrapper">
              <div className="w-full text-center tb-main-heading mt-2">
                {heading8 && heading8 !== ""
                  ? heading8
                  : "Drive Your Operations Forward – Discover Financing for Logistics Growth"}
              </div>
              <div className="w-full flex justify-center mt-8 items-center gap-2 md:gap-4 flex-col md:flex-row">
                <Link
                  href={"#"}
                  className="industry-scale-with-button text-center w-full lg:w-[20%]"
                >
                  {buttonText1 && buttonText1 !== ""
                    ? buttonText1
                    : "Get Started with Harvv"}
                </Link>
                <Link
                  href={"#"}
                  className="industry-explore-more-button text-center w-full lg:w-[20%]"
                >
                  {buttonText2 && buttonText2 !== ""
                    ? buttonText2
                    : "Fuel Your Fleet"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LogisticsWhyChooseUs;
