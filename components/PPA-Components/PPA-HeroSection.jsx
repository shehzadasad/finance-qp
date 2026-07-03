import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

function PPAHeroSection() {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [merchantName, setMerchantName] = useState("");

  useEffect(() => {
    // Function to get the base64 parameter
    const getBase64Param = () => {
      const queryString = router.asPath.split("?")[1];
      if (queryString) {
        return queryString;
      }
      return null;
    };

    // Function to decode and display the base64 parameter
    const displayBase64Param = () => {
      const base64String = getBase64Param();

      if (base64String) {
        try {
          const decodedValue = atob(base64String);
          const convertedValue = JSON.parse(decodedValue);
          setDate(convertedValue[0].date);
          setMerchantName(convertedValue[0].name);
          console.log(convertedValue);
        } catch (e) {
          console.log("Error decoding base64 string:", e);
        }
      } else {
        console.log("No String Found");
        const dateToday = new Date();
        const options = { year: "numeric", month: "long", day: "numeric" };
        const formattedDate = dateToday.toLocaleDateString("en-US", options);
        setDate(formattedDate);
        console.log(formattedDate);
      }
    };

    // Call the function to display the base64 parameter
    displayBase64Param();
  }, [router]);

  return (
    <div className="w-full flex justify-center items-center mt-3 px-2 lg:px-4 pb-2 lg:pb-4">
      <div className="w-full tb-wrapper border-2 flex justify-center items-center flex-col">
        <div className="w-full flex p-8 md:pt-[100px] md:pr-[16px] md:pb-[100px] md:pl-[16px] justify-center items-center flex-col tb-div1-wrapper">
          <div className="w-full">
            <h1 className="w-full flex text-center tb-main-heading2 justify-center items-center">
              Payment Processing Agreement
            </h1>
            <h2 className="w-full flex tb-sub-heading text-center justify-center mt-5 items-center">
              Latest updates : {date}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PPAHeroSection;
