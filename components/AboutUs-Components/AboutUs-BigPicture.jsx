import React from "react";

function AboutUsBigPicture({
  heading1,
  heading2,
  heading3,
  section1Heading,
  section1SubHeading,
  section2Heading,
  section2SubHeading,
  section3Heading,
  section3SubHeading,
}) {
  return (
    <div className="w-full px-2 lg:px-4 pb-2 lg:pb-4">
      <div className="p-5 md:pt-0 md:pl-[30px] md:pr-[30px] gap-6 flex justify-center items-center flex-col w-full md:mt-8 mt-0">
        <div className="w-full md:w-auto flex justify-center items-center flex-col">
          <div className="w-full flex justify-center flex-col md:flex-row items-center">
            <div className="il-services-wrapper flex justify-center items-center flex-row">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M11.8334 6.16663V4.04163L13.9584 1.91663L14.6667 3.33329L16.0834 4.04163L13.9584 6.16663H11.8334ZM11.8334 6.16663L9.00006 8.99992M16.0834 8.99996C16.0834 12.912 12.9121 16.0833 9.00008 16.0833C5.08806 16.0833 1.91675 12.912 1.91675 8.99996C1.91675 5.08794 5.08806 1.91663 9.00008 1.91663M12.5417 8.99996C12.5417 10.956 10.9561 12.5416 9.00008 12.5416C7.04407 12.5416 5.45841 10.956 5.45841 8.99996C5.45841 7.04395 7.04407 5.45829 9.00008 5.45829"
                  stroke="#FF27A0"
                  stroke-width="1.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <div className="il-services-heading ms-2">
                {heading1 && heading1 !== "" ? heading1 : "The Big Picture"}
              </div>
            </div>
          </div>
          <div className="w-full mt-2 md:mt-2 flex justify-center flex-col items-center">
            <div className="w-full flex justify-center items-center flex-col">
              <div className="w-full text-center il-industries-serve">
                {heading2 && heading2 !== "" ? heading2 : "The Heart of Harvv"}
              </div>
              <div className="w-full md:w-[70%] lg:w-[60%] mt-0 md:mt-2 text-center il-industries-serve-sub">
                {heading3 && heading3 !== ""
                  ? heading3
                  : "Empowering businesses to achieve financial freedom and sustainable growth through innovative and reliable financial solutions."}
              </div>
            </div>
          </div>
        </div>
        <div className="w-full au-hoh-wrapper p-5 md:pt-[24px] md:pr-[40px] md:pl-[40px] md:pb-[24px] flex justify-center items-center gap-4 flex-col">
          <div className="w-full au-hoh-inner-wrapper gap-4 flex justify-center md:justify-start items-center md:items-start flex-col md:flex-row">
            <div className="h-12 w-12 flex justify-center items-center rounded-full bg-[#FFF0F9]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M2.50047 13H8.50047M15.5005 13H21.5005M12.0005 7V21M12.0005 7C13.3812 7 14.5005 5.88071 14.5005 4.5M12.0005 7C10.6198 7 9.50047 5.88071 9.50047 4.5M4.00047 21L20.0005 21M4.00047 4.50001L9.50047 4.5M9.50047 4.5C9.50047 3.11929 10.6198 2 12.0005 2C13.3812 2 14.5005 3.11929 14.5005 4.5M14.5005 4.5L20.0005 4.5M8.88091 14.3364C8.48022 15.8706 7.11858 17 5.50047 17C3.88237 17 2.52073 15.8706 2.12004 14.3364C2.0873 14.211 2.07093 14.1483 2.06935 13.8979C2.06838 13.7443 2.12544 13.3904 2.17459 13.2449C2.25478 13.0076 2.34158 12.8737 2.51519 12.6059L5.50047 8L8.48576 12.6059C8.65937 12.8737 8.74617 13.0076 8.82636 13.2449C8.87551 13.3904 8.93257 13.7443 8.9316 13.8979C8.93002 14.1483 8.91365 14.211 8.88091 14.3364ZM21.8809 14.3364C21.4802 15.8706 20.1186 17 18.5005 17C16.8824 17 15.5207 15.8706 15.12 14.3364C15.0873 14.211 15.0709 14.1483 15.0693 13.8979C15.0684 13.7443 15.1254 13.3904 15.1746 13.2449C15.2548 13.0076 15.3416 12.8737 15.5152 12.6059L18.5005 8L21.4858 12.6059C21.6594 12.8737 21.7462 13.0076 21.8264 13.2449C21.8755 13.3904 21.9326 13.7443 21.9316 13.8979C21.93 14.1483 21.9137 14.211 21.8809 14.3364Z"
                  stroke="#FF27A0"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div className="w-full gap-4 flex justify-center md:justify-start items-center md:mt-2 flex-col">
              <div className="w-full au-hoh-heading text-center md:text-start">
                {section1Heading && section1Heading !== ""
                  ? section1Heading
                  : "Reduce Financial Stress"}
              </div>
              <div className="w-full au-hoh-sub-text text-center md:text-start">
                {section1SubHeading && section1SubHeading !== ""
                  ? section1SubHeading
                  : "Our customized financial services are designed to alleviate the pressures of managing cash flow, allowing business owners to focus on expanding their operations and driving innovation without the burden of immediate financial concerns."}
              </div>
            </div>
          </div>
          <div className="w-full rounded-[24px] flex justify-center items-center flex-col md:flex-row gap-4">
            <div className="w-full au-hoh-inner-wrapper gap-4 flex justify-center md:justify-start items-center md:items-start flex-col md:flex-row">
              <div className="h-12 w-12 flex justify-center items-center rounded-full bg-[#FFF0F9]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M6 11V15M18 9V13M17 4C19.4487 4 20.7731 4.37476 21.4321 4.66544C21.5199 4.70415 21.5638 4.72351 21.6904 4.84437C21.7663 4.91682 21.9049 5.12939 21.9405 5.22809C22 5.39274 22 5.48274 22 5.66274V16.4111C22 17.3199 22 17.7743 21.8637 18.0079C21.7251 18.2454 21.5914 18.3559 21.3319 18.4472C21.0769 18.5369 20.562 18.438 19.5322 18.2401C18.8114 18.1017 17.9565 18 17 18C14 18 11 20 7 20C4.55129 20 3.22687 19.6252 2.56788 19.3346C2.48012 19.2958 2.43624 19.2765 2.3096 19.1556C2.23369 19.0832 2.09512 18.8706 2.05947 18.7719C2 18.6073 2 18.5173 2 18.3373L2 7.58885C2 6.68009 2 6.2257 2.13628 5.99214C2.2749 5.75456 2.40859 5.64412 2.66806 5.55281C2.92314 5.46305 3.43803 5.56198 4.46783 5.75985C5.18862 5.89834 6.04348 6 7 6C10 6 13 4 17 4ZM14.5 12C14.5 13.3807 13.3807 14.5 12 14.5C10.6193 14.5 9.5 13.3807 9.5 12C9.5 10.6193 10.6193 9.5 12 9.5C13.3807 9.5 14.5 10.6193 14.5 12Z"
                    stroke="#FF27A0"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div className="w-full gap-4 flex justify-center md:justify-start items-center md:mt-2 flex-col">
                <div className="w-full au-hoh-heading text-center md:text-start">
                  {section2Heading && section2Heading !== ""
                    ? section2Heading
                    : "Enhance Payment Reliability"}
                </div>
                <div className="w-full au-hoh-sub-text text-center md:text-start">
                  {section2SubHeading && section2SubHeading !== ""
                    ? section2SubHeading
                    : "We deliver dependable payment solutions that minimize the risks of late payments and bad debts, offering our clients peace of mind and ensuring their businesses remain financially secure."}
                </div>
              </div>
            </div>
            <div className="w-full au-hoh-inner-wrapper gap-4 flex justify-center md:justify-start items-center md:items-start flex-col md:flex-row">
              <div className="h-12 w-12 flex justify-center items-center rounded-full bg-[#FFF0F9]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M11 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V13M12 8H16V12M15.5 3.5V2M19.4393 4.56066L20.5 3.5M20.5103 8.5H22.0103M3 13.3471C3.65194 13.4478 4.31987 13.5 5 13.5C9.38636 13.5 13.2653 11.3276 15.6197 8"
                    stroke="#FF27A0"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div className="w-full gap-4 flex justify-center md:justify-start items-center md:mt-2 flex-col">
                <div className="w-full au-hoh-heading text-center md:text-start">
                  {section3Heading && section3Heading !== ""
                    ? section3Heading
                    : "Streamline Financial Processes"}
                </div>
                <div className="w-full au-hoh-sub-text text-center md:text-start">
                  {section3SubHeading && section3SubHeading !== ""
                    ? section3SubHeading
                    : "By leveraging our advanced tools and dedicated support, we streamline financial management, making it more efficient for businesses to manage their accounts, optimize cash flow, and plan for long-term success."}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUsBigPicture;
