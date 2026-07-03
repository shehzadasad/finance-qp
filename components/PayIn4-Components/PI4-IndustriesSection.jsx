import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function PI4IndustriesSection({ heading, optionsArray, buttonText }) {
  const options_array =
    optionsArray && optionsArray !== "" ? JSON.parse(optionsArray) : [];
  return (
    <>
      {/* Why choose us Section */}

      <div className="w-full px-2 lg:px-4 pb-2 lg:pb-4">
        <div className="w-full bg-[#F9FAFB] rounded-[16px]">
          <div className="p-5 md:pt-[48px] md:pb-[48px] md:pl-[40px] md:pr-[40px] flex justify-center items-center gap-5 md:gap-16 flex-col w-full">
            <div className="w-100 tex-center my-3 md:my-0 pi4-industries-heading">
              {heading && heading !== "" ? heading : "Industries We Serve"}
            </div>
            <div className="w-full gap-3 flex justify-center items-center flex-col md:flex-row">
              <div className="w-full flex gap-3 md:gap-10 justify-center items-center flex-wrap">
                {options_array.map((item) => (
                  <div
                    style={{
                      boxShadow: "0px 1px 2px 0px rgba(16, 24, 40, 0.05)",
                    }}
                    className="rounded-2xl p-6 border-[0.5px] bg-[#fff] border-[#EAECF0] w-full md:w-[45%] gap-3 flex justify-start items-start flex-col"
                  >
                    <img
                      src={item.imageURL}
                      alt="Image"
                      loading="lazy"
                      style={{ height: "40px", width: "40px" }}
                    />
                    <div className="w-full text-start pi4-gs-heading">
                      {item.heading}
                    </div>
                    <div className="w-full flex justify-start items-start flex-col gap-1">
                      {item.features.map((item2, index) => (
                        <div className="w-full flex justify-start items-start gap-3 flex-row pi4-industries-sub-heading">
                          <div>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="21"
                              viewBox="0 0 20 21"
                              fill="none"
                            >
                              <path
                                d="M0 10.8086C0 5.28575 4.47715 0.808594 10 0.808594C15.5228 0.808594 20 5.28575 20 10.8086C20 16.3314 15.5228 20.8086 10 20.8086C4.47715 20.8086 0 16.3314 0 10.8086Z"
                                fill="#DCFAE6"
                              />
                              <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M14.2473 6.96698L8.28066 12.7253L6.69733 11.0336C6.40566 10.7586 5.94733 10.742 5.614 10.9753C5.289 11.217 5.19733 11.642 5.39733 11.9836L7.27233 15.0336C7.45566 15.317 7.77233 15.492 8.13066 15.492C8.47233 15.492 8.79733 15.317 8.98066 15.0336C9.28066 14.642 15.0057 7.81698 15.0057 7.81698C15.7557 7.05031 14.8473 6.37531 14.2473 6.95865V6.96698Z"
                                fill="#079455"
                              />
                            </svg>
                          </div>
                          <div>{item2}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full flex justify-center items-center mt-3 mb-3 md:mt-0 md:mb-0">
              <Link
                href={"/all-industries"}
                className="il-view-all-button text-center w-full md:w-auto"
              >
                {buttonText && buttonText !== ""
                  ? buttonText
                  : "View All Industries"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PI4IndustriesSection;
