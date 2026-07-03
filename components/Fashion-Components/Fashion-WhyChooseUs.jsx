import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function FashionWhyChooseUs({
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
  optionsArray2,
  buttonText1,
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
        <div className="w-full bg-[#F9FAFB] rounded-[16px]">
          <div className="p-5 md:pt-[48px] md:pb-[48px] md:pl-[40px] md:pr-[40px] flex justify-center items-center flex-col w-full mt-3">
            <div className="w-full flex md:justify-between justify-center flex-col md:flex-row items-center">
              <div className="il-services-wrapper flex justify-center items-center flex-row">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="18"
                  viewBox="0 0 17 18"
                  fill="none"
                >
                  <path
                    d="M8.50008 11.125C6.15287 11.125 4.25008 9.22221 4.25008 6.875V2.93982C4.25008 2.64668 4.25008 2.50011 4.2928 2.38274C4.36441 2.18599 4.5194 2.031 4.71615 1.95939C4.83352 1.91667 4.98009 1.91667 5.27323 1.91667H11.7269C12.0201 1.91667 12.1666 1.91667 12.284 1.95939C12.4808 2.031 12.6358 2.18599 12.7074 2.38274C12.7501 2.50011 12.7501 2.64668 12.7501 2.93982V6.87501C12.7501 9.22222 10.8473 11.125 8.50008 11.125ZM8.50008 11.125V13.25M12.7501 3.33334H14.5209C14.851 3.33334 15.016 3.33334 15.1461 3.38726C15.3197 3.45915 15.4576 3.59704 15.5295 3.7706C15.5834 3.90078 15.5834 4.0658 15.5834 4.39584V4.75001C15.5834 5.40873 15.5834 5.7381 15.511 6.00833C15.3145 6.74165 14.7417 7.31444 14.0084 7.51093C13.7382 7.58334 13.4088 7.58334 12.7501 7.58334M4.25008 3.33334H2.47925C2.14921 3.33334 1.98419 3.33334 1.85401 3.38726C1.68045 3.45915 1.54256 3.59704 1.47067 3.7706C1.41675 3.90078 1.41675 4.0658 1.41675 4.39584V4.75001C1.41675 5.40873 1.41675 5.7381 1.48916 6.00833C1.68565 6.74165 2.25844 7.31444 2.99176 7.51093C3.26199 7.58334 3.59135 7.58334 4.25008 7.58334M5.27323 16.0833H11.7269C11.9008 16.0833 12.0417 15.9424 12.0417 15.7685C12.0417 14.3776 10.9142 13.25 9.52323 13.25H7.47693C6.08599 13.25 4.95841 14.3776 4.95841 15.7685C4.95841 15.9424 5.09936 16.0833 5.27323 16.0833Z"
                    stroke="#FF27A0"
                    stroke-width="1.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div className="il-services-heading ms-2">
                  {heading1 && heading1 !== "" ? heading1 : "Benefit"}
                </div>
              </div>
            </div>
            <div className="w-full mt-2 md:mt-2 flex md:justify-between justify-center flex-col md:flex-row items-center">
              <div className="w-full flex md:justify-start justify-center items-center flex-col">
                <div className="w-full text-center md:text-start il-industries-serve">
                  {heading2 && heading2 !== ""
                    ? heading2
                    : "Scaling Your Fashion Business"}
                </div>
              </div>
            </div>
            <div className="w-full mt-7 md:mt-0 gap-3 flex justify-center items-center flex-col md:flex-row">
              <div className="w-full flex gap-3 md:gap-8 justify-center items-center flex-col">
                {options_array.map((item) => (
                  <div className="w-full gap-3 md:gap-5 flex justify-center items-center md:items-start flex-col md:flex-row">
                    <div className="ps-flash-wrapper">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M12.9999 2L4.09332 12.6879C3.74451 13.1064 3.57011 13.3157 3.56744 13.4925C3.56512 13.6461 3.63359 13.7923 3.75312 13.8889C3.89061 14 4.16304 14 4.7079 14H11.9999L10.9999 22L19.9064 11.3121C20.2552 10.8936 20.4296 10.6843 20.4323 10.5075C20.4346 10.3539 20.3661 10.2077 20.2466 10.1111C20.1091 10 19.8367 10 19.2918 10H11.9999L12.9999 2Z"
                          stroke="#344054"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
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
              <div className="w-full flex justify-center items-center flex-col">
                <img
                  loading="lazy"
                  src={image1}
                  alt="Image"
                  className="md:h-[434px] md:w-[394px]"
                />
              </div>
            </div>
          </div>
          <div className="flex md:mt-8 p-5 gap-5 md:pt-0 md:pl-[40px] md:pr-[40px] justify-center items-center flex-col md:flex-row w-full">
            <div className="w-full md:w-1/2 flex justify-center items-center">
              <img
                loading="lazy"
                src={image2}
                alt="Image"
                className="object-contain md:h-96 w-full"
              />
            </div>
            <div className="w-full gap-5 mt-8 md:mt-0 md:w-1/2 flex justify-center items-center flex-col">
              <div className="w-full flex md:justify-between justify-center flex-col md:flex-row items-center">
                <div className="il-services-wrapper flex justify-center items-center flex-row">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="18"
                    viewBox="0 0 17 18"
                    fill="none"
                  >
                    <path
                      d="M8.49992 11.125L6.37492 9.00001M8.49992 11.125C9.48935 10.7487 10.4385 10.2741 11.3333 9.70835M8.49992 11.125V14.6667C8.49992 14.6667 10.6462 14.2771 11.3333 13.25C12.0983 12.1025 11.3333 9.70835 11.3333 9.70835M6.37492 9.00001C6.75185 8.02211 7.22648 7.08472 7.79159 6.2021C8.61692 4.88246 9.76615 3.79592 11.13 3.04583C12.4938 2.29573 14.0268 1.90703 15.5833 1.91668C15.5833 3.84335 15.0308 7.22918 11.3333 9.70835M6.37492 9.00001H2.83325C2.83325 9.00001 3.22284 6.85376 4.24992 6.16668C5.39742 5.40168 7.79159 6.16668 7.79159 6.16668M3.18742 12.1875C2.12492 13.08 1.77075 15.7292 1.77075 15.7292C1.77075 15.7292 4.41992 15.375 5.31242 14.3125C5.81534 13.7175 5.80825 12.8038 5.24867 12.2513C4.97334 11.9885 4.61067 11.8366 4.23025 11.8249C3.84982 11.8131 3.47846 11.9422 3.18742 12.1875Z"
                      stroke="#FF27A0"
                      stroke-width="1.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <div className="il-services-heading ms-2">
                    {heading4 && heading4 !== "" ? heading4 : "Get Started"}
                  </div>
                </div>
              </div>
              <div className="w-full flex md:justify-between justify-center flex-col md:flex-row items-center">
                <div className="w-full flex md:justify-start justify-center items-center flex-col">
                  <div className="w-full text-center md:text-start il-industries-serve">
                    {heading5 && heading5 !== ""
                      ? heading5
                      : "Elevate Your Brand"}
                  </div>
                  <div className="w-full mt-0 md:mt-1 mb-3 md:mb-0 text-center md:text-start il-industries-serve-sub">
                    {heading6 && heading6 !== ""
                      ? heading6
                      : "Harvv ensures you maintain healthy cash flow while offering attractive terms to your fashion buyers."}
                  </div>
                </div>
              </div>
              <div className="w-full flex justify-center md:justify-start items-center">
                <button
                  onClick={() => {
                    router.push("/pricing");
                  }}
                  className="il-view-all-button w-full md:w-auto"
                >
                  {buttonText && buttonText !== ""
                    ? buttonText
                    : "Start Growing"}
                </button>
              </div>
            </div>
          </div>
          <div className="flex p-5 md:mt-8 md:pt-0 md:pl-[40px] md:pr-[40px] justify-center items-center flex-col w-full">
            <div className="si-ctc-heading w-full text-center">
              {heading7 && heading7 !== ""
                ? heading7
                : "Clearing Financial Constraints"}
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
            <div className="w-full flex justify-center items-center mt-5">
              <Link
                href={"https://b2b.harvv.com/register"}
                className="il-view-all-button text-center w-full md:w-auto"
              >
                {buttonText1 && buttonText1 !== ""
                  ? buttonText1
                  : "Request Info"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default FashionWhyChooseUs;
