import React from "react";

function PI4HowItWorks({ image, heading, step1, step2, step3, step4 }) {
  const step_1 = step1 && step1 !== "" ? JSON.parse(step1) : [];
  const step_2 = step2 && step2 !== "" ? JSON.parse(step2) : [];
  const step_3 = step3 && step3 !== "" ? JSON.parse(step3) : [];
  const step_4 = step4 && step4 !== "" ? JSON.parse(step4) : [];
  return (
    <>
      {/* Hero Section */}

      <div className="w-full flex justify-center items-center mt-3 px-2 lg:px-4 pb-2 lg:pb-4">
        <div
          style={{
            borderRadius: "16px",
            backgroundImage: `url('https://b2bstorageharvv.blob.core.windows.net/harvv-images/pay-in-4/pi4-works-bg.png')`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
          className="w-full gap-5 md:gap-0 flex p-5 md:pt-[64px] md:pr-[48px] md:pb-[64px] md:pl-[48px] justify-center items-start flex-col md:flex-row"
        >
          <div className="w-full flex justify-center items-center flex-col">
            <img
              loading="lazy"
              src={image}
              alt="Image"
              className="object-contain md:h-[400pt] w-auto"
            />
          </div>
          <div className="w-full flex justify-center items-center flex-col">
            <div class="p-4 max-w-xl mx-auto">
              <h2 class="w-full text-center md:text-start font-heading text-gray-100 mb-8 text-3xl font-bold lg:text-4xl">
                {heading && heading !== "" ? heading : "How It Works"}
              </h2>

              <div class="flex">
                <div class="mr-4 flex flex-col items-center">
                  <div>
                    <div class="flex h-10 text-slate-200 font-bold w-10 items-center justify-center rounded-full bg-[#FF007A]">
                      1
                    </div>
                  </div>
                  <div class="h-full w-px border-dashed border-[#FF27A0] border-[1px]"></div>
                </div>
                <div class="pt-1 pb-8">
                  <p class="mb-2 text-xl font-bold text-slate-300">
                    {step_1.heading}
                  </p>
                  <p class="text-slate-400">{step_1.subHeading}</p>
                </div>
              </div>

              <div class="flex">
                <div class="mr-4 flex flex-col items-center">
                  <div>
                    <div class="flex h-10 text-slate-200 font-bold w-10 items-center justify-center rounded-full bg-[#FF007A]">
                      2
                    </div>
                  </div>
                  <div class="h-full w-px border-dashed border-[#FF27A0] border-[1px]"></div>
                </div>
                <div class="pt-1 pb-8">
                  <p class="mb-2 text-xl font-bold text-slate-300">
                    {step_2.heading}
                  </p>
                  <p class="text-slate-400">{step_2.subHeading}</p>
                </div>
              </div>

              <div class="flex">
                <div class="mr-4 flex flex-col items-center">
                  <div>
                    <div class="flex h-10 text-slate-200 font-bold w-10 items-center justify-center rounded-full bg-[#FF007A]">
                      3
                    </div>
                  </div>
                  <div class="h-full w-px border-dashed border-[#FF27A0] border-[1px]"></div>
                </div>
                <div class="pt-1 pb-8">
                  <p class="mb-2 text-xl font-bold text-slate-300">
                    {step_3.heading}
                  </p>
                  <p class="text-slate-400">{step_3.subHeading}</p>
                </div>
              </div>

              <div class="flex">
                <div class="mr-4 flex flex-col items-center">
                  <div>
                    <div class="flex h-10 text-slate-200 font-bold w-10 items-center justify-center rounded-full bg-[#FF007A]">
                      4
                    </div>
                  </div>
                </div>
                <div class="pt-1 pb-8">
                  <p class="mb-2 text-xl font-bold text-slate-300">
                    {step_4.heading}
                  </p>
                  <p class="text-slate-400">{step_4.subHeading}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PI4HowItWorks;
