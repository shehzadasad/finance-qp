import React, { useState, useEffect } from "react";
import { useMediaQuery } from "react-responsive";
import imgFeature from "@/public/images/image-feature.png";

function HomePageWhyChooseUs({
  heading1,
  heading2,
  subHeading,
  ls1Heading,
  ls1SubHeading,
  ls2Heading,
  ls2SubHeading,
  ls3Heading,
  ls3SubHeading,
  rs1Heading,
  rs1Image,
  rs1SubHeading,
  rs2Heading,
  rs2SubHeading,
}) {
  return (
    <div className="w-full px-2 lg:px-4">
      <div
        style={{
          background: "linear-gradient(304deg, #FFF0F9 3.43%, #FFF 92.37%)",
        }}
        className="w-full rounded-[16px]"
      >
        <div className="p-5 md:pt-[48px] md:pb-[48px] md:pl-[40px] md:pr-[40px] flex justify-center items-center flex-col w-full md:mt-10 mt-5">
          <div className="w-full flex justify-center flex-col items-center">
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
                {heading1 && heading1 !== "" ? heading1 : "Why Choose Us"}
              </div>
            </div>
          </div>
          <div className="w-full mt-2 md:mt-2 flex justify-center flex-col items-center">
            <div className="w-full flex justify-center items-center flex-col">
              <div className="w-full text-center il-industries-serve">
                {heading2 && heading2 !== ""
                  ? heading2
                  : "How We Make Things Better for You"}
              </div>
              <div className="w-full mt-0 md:mt-1 mb-3 md:mb-0 text-center il-industries-serve-sub">
                {subHeading && subHeading !== ""
                  ? subHeading
                  : "Discover the Benefits of Harvv Financing for Your Business"}
              </div>
            </div>
          </div>
          <div className="w-full p-4 bg-[#F9FAFB] gap-4 rounded-[24px] mt-5 flex justify-center flex-col items-center">
            <div className="w-full flex justify-center items-center flex-col md:flex-row gap-4">
              <div className="w-full flex justify-center items-center flex-col gap-4 lg:h-[504px]">
                <div className="w-full h-full bg-[#fff] p-6 rounded-[24px] flex justify-center md:justify-start items-center gap-4 flex-col">
                  <div className="w-full flex justify-center md:justify-start items-center">
                    <div className="w-[48px] h-[48px] p-[12px] flex justify-center items-center rounded-full bg-[#FFF0F9]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="25"
                        height="24"
                        viewBox="0 0 25 24"
                        fill="none"
                      >
                        <path
                          d="M21.5 10H3.5M16.5 2V6M8.5 2V6M8.3 22H16.7C18.3802 22 19.2202 22 19.862 21.673C20.4265 21.3854 20.8854 20.9265 21.173 20.362C21.5 19.7202 21.5 18.8802 21.5 17.2V8.8C21.5 7.11984 21.5 6.27976 21.173 5.63803C20.8854 5.07354 20.4265 4.6146 19.862 4.32698C19.2202 4 18.3802 4 16.7 4H8.3C6.61984 4 5.77976 4 5.13803 4.32698C4.57354 4.6146 4.1146 5.07354 3.82698 5.63803C3.5 6.27976 3.5 7.11984 3.5 8.8V17.2C3.5 18.8802 3.5 19.7202 3.82698 20.362C4.1146 20.9265 4.57354 21.3854 5.13803 21.673C5.77976 22 6.61984 22 8.3 22Z"
                          stroke="#FF27A0"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="w-full text-center hns-wcu-heading md:text-start">
                    {ls1Heading && ls1Heading !== ""
                      ? ls1Heading
                      : "Flexible Payment Options for Your Customers"}
                  </div>
                  <div className="w-full text-center hns-wcu-sub-heading md:text-start">
                    {ls1SubHeading && ls1SubHeading !== ""
                      ? ls1SubHeading
                      : "Offer net 30, 60, or 90-day terms to your customers just after getting 80% transactions through Harvv, making it easier for them to buy and boosting your sales."}
                  </div>
                </div>
                <div className="w-full h-full bg-[#fff] p-6 rounded-[24px] flex justify-center md:justify-start items-center gap-4 flex-col">
                  <div className="w-full flex justify-center md:justify-start items-center">
                    <div className="w-[48px] h-[48px] p-[12px] flex justify-center items-center rounded-full bg-[#FFF0F9]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="25"
                        height="24"
                        viewBox="0 0 25 24"
                        fill="none"
                      >
                        <path
                          d="M9.5 11.5004L11.5 13.5004L16 9.00036M20.5 12.0004C20.5 16.9088 15.146 20.4788 13.198 21.6152C12.9766 21.7444 12.8659 21.809 12.7097 21.8425C12.5884 21.8685 12.4116 21.8685 12.2903 21.8425C12.1341 21.809 12.0234 21.7444 11.802 21.6152C9.85396 20.4788 4.5 16.9088 4.5 12.0004V7.21796C4.5 6.41845 4.5 6.01869 4.63076 5.67506C4.74627 5.3715 4.93398 5.10064 5.17766 4.88589C5.4535 4.6428 5.8278 4.50243 6.5764 4.22171L11.9382 2.21103C12.1461 2.13307 12.25 2.09409 12.357 2.07864C12.4518 2.06493 12.5482 2.06493 12.643 2.07864C12.75 2.09409 12.8539 2.13307 13.0618 2.21103L18.4236 4.22171C19.1722 4.50243 19.5465 4.6428 19.8223 4.88589C20.066 5.10064 20.2537 5.3715 20.3692 5.67506C20.5 6.01869 20.5 6.41845 20.5 7.21796V12.0004Z"
                          stroke="#FF27A0"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="w-full text-center hns-wcu-heading md:text-start">
                    {ls2Heading && ls2Heading !== ""
                      ? ls2Heading
                      : "No Personal Guarantees Required"}
                  </div>
                  <div className="w-full text-center hns-wcu-sub-heading md:text-start">
                    {ls2SubHeading && ls2SubHeading !== ""
                      ? ls2SubHeading
                      : "Reducing risk for business owners when using Harvv’s services."}
                  </div>
                </div>
              </div>
              <div
                style={{
                  background:
                    "linear-gradient(345deg, #EC008C -2%, #FC6767 83.36%)",
                }}
                className="w-full flex justify-center rounded-[24px] items-center flex-col gap-2.5 lg:h-[504px]"
              >
                <div className="w-full flex justify-center items-center">
                  <img
                    loading="lazy"
                    src={
                      rs1Image && rs1Image !== "" ? rs1Image : imgFeature.src
                    }
                    alt="Image"
                    className="md:h-[344px] p-6"
                  />
                </div>
                <div className="w-full p-6 flex justify-center items-center flex-col md:flex-row gap-4">
                  <div className="w-full flex justify-center items-center flex-col gap-2.5">
                    <div className="w-full text-center md:text-start hns-wcu-cfc-heading">
                      {rs1Heading && rs1Heading !== ""
                        ? rs1Heading
                        : "Flexible Payment Terms"}
                    </div>
                    <div className="w-full text-center md:text-start hns-wcu-cfc-sub-heading">
                      {rs1SubHeading && rs1SubHeading !== ""
                        ? rs1SubHeading
                        : "Offering 30, 60, and 90-day net terms tailored to customer needs"}
                    </div>
                  </div>
                  <div className="flex justify-center items-center">
                    <img
                      loading="lazy"
                      src="https://b2bstorageharvv.blob.core.windows.net/harvv-images/fpt-image-rs.png"
                      alt="Image"
                      className="md:h-[70pt] md:w-[100pt] h-[100pt] w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full lg:h-[254px] flex justify-center items-center flex-col md:flex-row gap-4">
              <div className="w-full h-full bg-[#fff] p-6 rounded-[24px] flex justify-center md:justify-start items-center gap-4 flex-col">
                <div className="w-full flex justify-center md:justify-start items-center">
                  <div className="w-[48px] h-[48px] p-[12px] flex justify-center items-center rounded-full bg-[#FFF0F9]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                    >
                      <path
                        d="M12.5 15C14.1569 15 15.5 13.6569 15.5 12C15.5 10.3431 14.1569 9 12.5 9C10.8431 9 9.5 10.3431 9.5 12C9.5 13.6569 10.8431 15 12.5 15Z"
                        stroke="#FF27A0"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M19.2273 14.7273C19.1063 15.0015 19.0702 15.3056 19.1236 15.6005C19.1771 15.8954 19.3177 16.1676 19.5273 16.3818L19.5818 16.4364C19.7509 16.6052 19.885 16.8057 19.9765 17.0265C20.068 17.2472 20.1151 17.4838 20.1151 17.7227C20.1151 17.9617 20.068 18.1983 19.9765 18.419C19.885 18.6397 19.7509 18.8402 19.5818 19.0091C19.413 19.1781 19.2124 19.3122 18.9917 19.4037C18.771 19.4952 18.5344 19.5423 18.2955 19.5423C18.0565 19.5423 17.8199 19.4952 17.5992 19.4037C17.3785 19.3122 17.178 19.1781 17.0091 19.0091L16.9545 18.9545C16.7403 18.745 16.4682 18.6044 16.1733 18.5509C15.8784 18.4974 15.5742 18.5335 15.3 18.6545C15.0311 18.7698 14.8018 18.9611 14.6403 19.205C14.4788 19.4489 14.3921 19.7347 14.3909 20.0273V20.1818C14.3909 20.664 14.1994 21.1265 13.8584 21.4675C13.5174 21.8084 13.0549 22 12.5727 22C12.0905 22 11.6281 21.8084 11.2871 21.4675C10.9461 21.1265 10.7545 20.664 10.7545 20.1818V20.1C10.7475 19.7991 10.6501 19.5073 10.475 19.2625C10.2999 19.0176 10.0552 18.8312 9.77273 18.7273C9.49853 18.6063 9.19437 18.5702 8.89947 18.6236C8.60456 18.6771 8.33244 18.8177 8.11818 19.0273L8.06364 19.0818C7.89478 19.2509 7.69425 19.385 7.47353 19.4765C7.2528 19.568 7.01621 19.6151 6.77727 19.6151C6.53834 19.6151 6.30174 19.568 6.08102 19.4765C5.86029 19.385 5.65977 19.2509 5.49091 19.0818C5.32186 18.913 5.18775 18.7124 5.09626 18.4917C5.00476 18.271 4.95766 18.0344 4.95766 17.7955C4.95766 17.5565 5.00476 17.3199 5.09626 17.0992C5.18775 16.8785 5.32186 16.678 5.49091 16.5091L5.54545 16.4545C5.75503 16.2403 5.89562 15.9682 5.9491 15.6733C6.00257 15.3784 5.96647 15.0742 5.84545 14.8C5.73022 14.5311 5.53887 14.3018 5.29497 14.1403C5.05107 13.9788 4.76526 13.8921 4.47273 13.8909H4.31818C3.83597 13.8909 3.37351 13.6994 3.03253 13.3584C2.69156 13.0174 2.5 12.5549 2.5 12.0727C2.5 11.5905 2.69156 11.1281 3.03253 10.7871C3.37351 10.4461 3.83597 10.2545 4.31818 10.2545H4.4C4.7009 10.2475 4.99273 10.1501 5.23754 9.97501C5.48236 9.79991 5.66883 9.55521 5.77273 9.27273C5.89374 8.99853 5.92984 8.69437 5.87637 8.39947C5.8229 8.10456 5.68231 7.83244 5.47273 7.61818L5.41818 7.56364C5.24913 7.39478 5.11503 7.19425 5.02353 6.97353C4.93203 6.7528 4.88493 6.51621 4.88493 6.27727C4.88493 6.03834 4.93203 5.80174 5.02353 5.58102C5.11503 5.36029 5.24913 5.15977 5.41818 4.99091C5.58704 4.82186 5.78757 4.68775 6.00829 4.59626C6.22901 4.50476 6.46561 4.45766 6.70455 4.45766C6.94348 4.45766 7.18008 4.50476 7.4008 4.59626C7.62152 4.68775 7.82205 4.82186 7.99091 4.99091L8.04545 5.04545C8.25971 5.25503 8.53183 5.39562 8.82674 5.4491C9.12164 5.50257 9.4258 5.46647 9.7 5.34545H9.77273C10.0416 5.23022 10.2709 5.03887 10.4324 4.79497C10.594 4.55107 10.6807 4.26526 10.6818 3.97273V3.81818C10.6818 3.33597 10.8734 2.87351 11.2144 2.53253C11.5553 2.19156 12.0178 2 12.5 2C12.9822 2 13.4447 2.19156 13.7856 2.53253C14.1266 2.87351 14.3182 3.33597 14.3182 3.81818V3.9C14.3193 4.19253 14.406 4.47834 14.5676 4.72224C14.7291 4.96614 14.9584 5.15749 15.2273 5.27273C15.5015 5.39374 15.8056 5.42984 16.1005 5.37637C16.3954 5.3229 16.6676 5.18231 16.8818 4.97273L16.9364 4.91818C17.1052 4.74913 17.3057 4.61503 17.5265 4.52353C17.7472 4.43203 17.9838 4.38493 18.2227 4.38493C18.4617 4.38493 18.6983 4.43203 18.919 4.52353C19.1397 4.61503 19.3402 4.74913 19.5091 4.91818C19.6781 5.08704 19.8122 5.28757 19.9037 5.50829C19.9952 5.72901 20.0423 5.96561 20.0423 6.20455C20.0423 6.44348 19.9952 6.68008 19.9037 6.9008C19.8122 7.12152 19.6781 7.32205 19.5091 7.49091L19.4545 7.54545C19.245 7.75971 19.1044 8.03183 19.0509 8.32674C18.9974 8.62164 19.0335 8.9258 19.1545 9.2V9.27273C19.2698 9.54161 19.4611 9.77093 19.705 9.93245C19.9489 10.094 20.2347 10.1807 20.5273 10.1818H20.6818C21.164 10.1818 21.6265 10.3734 21.9675 10.7144C22.3084 11.0553 22.5 11.5178 22.5 12C22.5 12.4822 22.3084 12.9447 21.9675 13.2856C21.6265 13.6266 21.164 13.8182 20.6818 13.8182H20.6C20.3075 13.8193 20.0217 13.906 19.7778 14.0676C19.5339 14.2291 19.3425 14.4584 19.2273 14.7273Z"
                        stroke="#FF27A0"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                </div>
                <div className="w-full text-center hns-wcu-heading md:text-start">
                  {ls3Heading && ls3Heading !== ""
                    ? ls3Heading
                    : "Best in Class AR Automation"}
                </div>
                <div className="w-full text-center hns-wcu-sub-heading md:text-start">
                  {ls3SubHeading && ls3SubHeading !== ""
                    ? ls3SubHeading
                    : "Our AR automation tool saves time by automating invoicing and payment collections, allowing you to focus on growth."}
                </div>
              </div>
              <div className="w-full h-full bg-[#fff] p-6 rounded-[24px] flex justify-center md:justify-start items-center gap-4 flex-col">
                <div className="w-full flex justify-center md:justify-start items-center">
                  <div className="w-[48px] h-[48px] p-[12px] flex justify-center items-center rounded-full bg-[#FFF0F9]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M9 17.5H3.5M6.5 12H2M9 6.5H4M17 3L10.4036 12.235C10.1116 12.6438 9.96562 12.8481 9.97194 13.0185C9.97744 13.1669 10.0486 13.3051 10.1661 13.3958C10.3011 13.5 10.5522 13.5 11.0546 13.5H16L15 21L21.5964 11.765C21.8884 11.3562 22.0344 11.1519 22.0281 10.9815C22.0226 10.8331 21.9514 10.6949 21.8339 10.6042C21.6989 10.5 21.4478 10.5 20.9454 10.5H16L17 3Z"
                        stroke="#FF27A0"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                </div>
                <div className="w-full text-center hns-wcu-heading md:text-start">
                  {rs2Heading && rs2Heading !== ""
                    ? rs2Heading
                    : "No more Delayed Payments"}
                </div>
                <div className="w-full text-center hns-wcu-sub-heading md:text-start">
                  {rs2SubHeading && rs2SubHeading !== ""
                    ? rs2SubHeading
                    : "Harvv Direct Payment ensures faster, seamless payments directly from your customers, allowing you to reduce delays and get paid on time"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePageWhyChooseUs;
