import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

function IndustriesListSection({ industries }) {
  const router = useRouter();
  const industriesList =
    industries && industries !== "" ? JSON.parse(industries) : [];
  return (
    <div className="w-full px-4 py-4">
      <div className="flex md:px-10 justify-between gap-6 md:gap-5 items-center flex-wrap w-full bg-white">
        {industriesList &&
          industriesList.map((item) => (
            <>
              <div
                style={{
                  backgroundImage: `url("${item.bgSrc}")`,
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                }}
                className="w-full flex justify-end items-end flex-col ai-wrapper h-[408px] md:w-[320px]"
              >
                <div className="mb-2 w-full text-start ai-heading">
                  {item.heading}
                </div>
                <div className="mb-3 w-full text-start ai-sub-heading">
                  {item.subHeading}
                </div>
                {item.url !== "#" && (
                  <>
                    <button
                      disabled={item.url === "#" && true}
                      onClick={() => {
                        router.push(item.url);
                      }}
                      className="w-full ai-button flex justify-center gap-2 md:gap-0 md:justify-between items-center flex-row"
                    >
                      <div>Learn More</div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M4.16675 10H15.8334M15.8334 10L10.0001 4.16669M15.8334 10L10.0001 15.8334"
                          stroke="#101828"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </>
          ))}
      </div>
    </div>
  );
}

export default IndustriesListSection;
