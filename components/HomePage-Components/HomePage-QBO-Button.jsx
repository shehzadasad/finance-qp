import React, { useState, useEffect } from "react";
import qb_Logo from "@/public/images/quickBooks_logo.png";
import Link from "next/link";

function HomePageQBOButton() {
  const [CIOAnonymousID, setCIOAnonymousID] = useState("");
  function generateUniqueId() {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz";
    let id = "anon_";

    for (let i = 0; i < 9; i++) {
      id += chars[Math.floor(Math.random() * chars.length)];
    }

    return id;
  }

  useEffect(() => {
    const anonymous_ID = generateUniqueId();
    setCIOAnonymousID(anonymous_ID);
  }, []);
  return (
    <div className="w-full flex justify-center px-2 md:px-0 md:mt-3 mb-5 items-center">
      {/* <form
        action="https://stage.harvv.com/onboarding/connectquickbooks"
        method="POST"
        target="_blank"
        className="w-full flex justify-center items-center"
      >
        <input type="hidden" name="account_type" value="buyer" />
        <input
          type="hidden"
          name="customer_io_anonymous_id"
          value={CIOAnonymousID}
        />
        <input type="hidden" name="term-and_conditions" value="true" />
        <button
          type="submit"
          className="il-view-all-button gap-2 flex justify-center items-center w-full md:w-auto"
        >
          <img
            src={qb_Logo.src}
            alt="Image"
            style={{ height: "20px", width: "20px" }}
          />
          <div>Sign up with QuickBooks</div>
        </button>
      </form> */}
      <Link
        href={"https://b2b.harvv.com/register/as/merchant"}
        target="_blank"
        className="il-view-all-button gap-2 flex justify-center items-center w-full md:w-auto"
      >
        <img
          loading="lazy"
          src={qb_Logo.src}
          alt="Image"
          style={{ height: "20px", width: "20px" }}
        />
        <div>Sign up with QuickBooks</div>
      </Link>
    </div>
  );
}

export default HomePageQBOButton;
