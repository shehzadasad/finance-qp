import React, { useEffect, useState } from "react";
import {
  Disclosure,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";
import logo from "@/public/logo/logo_harvv.png";
import Link from "next/link";
import { useRouter } from "next/router";
import Head from "next/head";

function Navbar({ activePage, navBarArray, logoDynamicPayIn4 }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        // Adjust scroll value as needed
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  const navigation =
    navBarArray && navBarArray !== "" ? JSON.parse(navBarArray) : [];

  function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
  }

  return (
    <>
      <Head>
        <title>Harvv Financing - Factor Now, Pay Later</title>
        <link rel="icon" href="/favicon.ico" />
        <meta
          name="google-site-verification"
          content="Ni6YdE8KilpQuPWy0WHCN-75jvLX84tmKVLrPGHn38Q"
        />
        <meta
          name="description"
          content="Harvv Financing provides flexible invoice factoring with 100% advance, low fees, no risk, and no personal guarantees. Boost your cash flow today!"
        />
        <meta
          name="keywords"
          content="invoice factoring, business financing, cash flow solutions, B2B financing, payment solutions, invoice management, business loans"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Harvv Financing" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          property="og:title"
          content="Harvv Financing - Factor Now, Pay Later"
        />
        <meta
          property="og:description"
          content="Transform your business cash flow with 100% advance, no risk, low fees, and no personal guarantees."
        />
        <meta
          property="og:image"
          content="https://harvv.com/assets/Logo/qp.png"
        />
        <meta property="og:url" content="https://harvv.com" />
        <meta property="og:type" content="website" />

        {/* <!-- Twitter Card Tags --> */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Harvv Financing - Factor Now, Pay Later"
        />
        <meta
          name="twitter:description"
          content="Transform your business cash flow with 100% advance, no risk, low fees, and no personal guarantees."
        />
        <meta
          name="twitter:image"
          content="https://harvv.com/assets/Logo/qp.png"
        />
        <link rel="canonical" href="https://harvv.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FinancialService",
              name: "Harvv Financing",
              description:
                "Business financing solutions offering invoice factoring with 100% advance, no risk, and low fees.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "2451 W Grapevine Circle, Suite 565",
                addressLocality: "Grapevine",
                addressRegion: "TX",
                postalCode: "75028",
                addressCountry: "US",
              },
              telephone: "+1 (844) 900-3096",
              email: "b2b@harvv.com",
              url: "https://harvv.com",
              sameAs: [
                "https://www.youtube.com/channel/UCr8fDJy9RtoXLmT9ceDczYA",
                "https://www.linkedin.com/company/qisstpay/mycompany/",
                "https://www.facebook.com/qisstpay",
                "https://www.instagram.com/qisstpay/",
              ],
              priceRange: "$$$",
            }),
          }}
        />
      </Head>
      <h1 className="hidden">Harvv Financing - Factor Now, Pay Later</h1>
      <h2 className="hidden">Harvv Financing - Factor Now, Pay Later</h2>
      {/* Navbar */}
      <Disclosure
        as="nav"
        className={`${
          isSticky ? "fixed top-0 z-40" : ""
        } w-full bg-[#fff] navbar-wrapper`}
      >
        <div
          className={`${
            isSticky ? "lg:pt-5" : "lg:pt-0"
          } w-full bg-transparent px-2 sm:px-6 lg:px-12 lg:py-4`}
        >
          <div className="relative flex h-16 items-center justify-between">
            <div className="absolute inset-y-0 left-0 flex items-center lg:hidden">
              {/* Mobile menu button */}
              <button
                onClick={toggleDrawer}
                className="inline-flex items-center justify-center p-2"
              >
                <span className="sr-only">Open main menu</span>
                {!isOpen && <Bars3Icon className="block h-8 w-8" />}
              </button>
            </div>
            <div className="flex w-full items-center justify-center sm:items-center lg:justify-between">
              <div className="flex flex-shrink-0 items-center">
                <img
                  loading="lazy"
                  alt="Harvv Logo"
                  src={
                    logoDynamicPayIn4 && logoDynamicPayIn4 !== ""
                      ? logoDynamicPayIn4
                      : logo.src
                  }
                  onClick={() =>
                    logoDynamicPayIn4 && logoDynamicPayIn4 !== ""
                      ? router.push("/pay-in-4")
                      : router.push("/home")
                  }
                  className={`${
                    logoDynamicPayIn4 && logoDynamicPayIn4 !== ""
                      ? "h-12"
                      : "h-8"
                  } w-auto cursor-pointer`}
                />
              </div>
              <div className="hidden navbar-links-wrapper lg:ml-6 lg:flex">
                <div className="flex space-x-6">
                  {navigation.map((item) => (
                    <div
                      key={item.name}
                      className="relative flex justify-center items-center"
                    >
                      {item.children ? (
                        <Menu
                          as="div"
                          className="relative inline-block text-left"
                        >
                          <div>
                            <MenuButton className="navbar-link hover:text-[#FF007A] rounded-md px-3 py-2 text-sm font-medium flex w-full justify-center items-center gap-x-1.5">
                              {item.name}
                              <ChevronDownIcon className="-mr-1 h-5 w-5 navbar-link hover:text-[#FF007A]" />
                            </MenuButton>
                          </div>

                          <MenuItems
                            style={{
                              width: "520px",
                              maxHeight: "400px", // Control max height if you want it scrollable within bounds
                              overflowY: "auto", // Scroll only within menu
                              boxShadow:
                                "0px 20px 24px -4px rgba(16, 24, 40, 0.08), 0px 8px 8px -4px rgba(16, 24, 40, 0.03)",
                            }}
                            className="absolute flex justify-between flex-wrap z-10 p-2 gap-3 mt-2 rounded-xl bg-white border-[#EAECF0] border-[1px]"
                          >
                            {item.children.map((child) => (
                              <MenuItem key={child.name}>
                                <button
                                  disabled={child.href === "#"}
                                  onClick={() => router.push(child.href)}
                                  className={classNames(
                                    child.current === "true"
                                      ? "navbar-child-heading-active"
                                      : "navbar-child-heading",
                                    "flex w-[45%] justify-start flex-col items-start gap-4"
                                  )}
                                >
                                  <div className="flex w-full justify-start items-start flex-row gap-4">
                                    <img
                                      loading="lazy"
                                      src={child.icon}
                                      style={{
                                        height: "18px",
                                        width: "18px",
                                      }}
                                      alt="Logo Image"
                                    />
                                    <div className="flex w-full justify-start items-start flex-col gap-1">
                                      <div className="navbar-child-item-heading flex justify-start items-start flex-row gap-1 w-full text-start">
                                        <div>{child.name}</div>
                                        {child.href === "#" && (
                                          <div>
                                            <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              width="14"
                                              height="14"
                                              viewBox="0 0 20 20"
                                              fill="none"
                                            >
                                              <path
                                                d="M5.91784 8.33333H5.83366V6.66667C5.83366 4.36548 7.69914 2.5 10.0003 2.5C12.3015 2.5 14.167 4.36548 14.167 6.66667V8.33333H14.0828M10.0003 11.6667V13.3333M15.8337 12.5C15.8337 15.7217 13.222 18.3333 10.0003 18.3333C6.77866 18.3333 4.16699 15.7217 4.16699 12.5C4.16699 9.27834 6.77866 6.66667 10.0003 6.66667C13.222 6.66667 15.8337 9.27834 15.8337 12.5Z"
                                                stroke="#FF007A"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                              />
                                            </svg>
                                          </div>
                                        )}
                                      </div>
                                      <div className="navbar-child-item-sub-heading w-full text-start">
                                        {child.subHeading}
                                      </div>
                                    </div>
                                  </div>
                                </button>
                              </MenuItem>
                            ))}
                          </MenuItems>
                        </Menu>
                      ) : (
                        <button
                          type="button"
                          onClick={() => router.push(item.href)}
                          className={classNames(
                            item.current === "true"
                              ? "navbar-link-active text-[#FF007A]"
                              : "navbar-link hover:text-[#FF007A]",
                            "rounded-md px-3 py-2 text-sm font-medium"
                          )}
                        >
                          {item.name}
                        </button>
                      )}
                    </div>
                  ))}
                  <div className="relative flex justify-center items-center">
                    <Link
                      href={"https://www.payin4.com"}
                      target="_blank"
                      className={classNames(
                        "navbar-link hover:text-[#FF007A] rounded-md px-3 py-2 text-sm font-medium"
                      )}
                    >
                      Pay In 4
                    </Link>
                  </div>
                </div>
              </div>

              <div className="absolute hidden inset-y-0 right-0 lg:flex items-center pr-2 gap-x-3 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                <Link
                  target="_blank"
                  href="https://b2b.harvv.com/"
                  className="navbar-login-button"
                >
                  Log In
                </Link>
                <Link
                  target="_blank"
                  href="https://b2b.harvv.com/register"
                  className="navbar-sign-up-button"
                >
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Disclosure>

      {/* Side Drawer */}
      <div
        className={`fixed inset-0 z-50 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-700 bg-white w-full h-full shadow-lg`}
      >
        <div className="p-4 flex w-full h-full flex-col gap-6">
          <div className="flex w-full justify-between items-center flex-row">
            <img
              loading="lazy"
              alt="Harvv Logo"
              src={logo.src}
              onClick={() => router.push("/home")}
              className="h-8 w-auto cursor-pointer"
            />
            <button onClick={toggleDrawer} className="self-end">
              <XMarkIcon className="block h-6 w-6" />
            </button>
          </div>
          <ul className="w-full h-full">
            {navigation.map((item) => (
              <li key={item.name} className="mb-2 bg-white w-full">
                {item.children ? (
                  <Menu
                    as="div"
                    className="relative w-full inline-block text-left"
                  >
                    <MenuButton className="outline-none navbar-link border hover:text-[#FF007A] rounded-md px-3 py-2 text-sm font-medium flex w-full justify-between items-center gap-x-1.5">
                      {item.name}
                      <ChevronDownIcon className="-mr-1 h-5 w-5 navbar-link hover:text-[#FF007A]" />
                    </MenuButton>
                    <MenuItems className="h-96 outline-none overflow-scroll absolute flex justify-between flex-col z-10 p-2 gap-3 mt-2 rounded-md bg-white border-[#EAECF0] border-[1px]">
                      {item.children.map((child) => (
                        <MenuItem key={child.name}>
                          <button
                            disabled={child.href === "#" && true}
                            onClick={() => router.push(child.href)}
                            className={classNames(
                              child.current === "true"
                                ? "navbar-child-heading-active"
                                : "navbar-child-heading",
                              "flex w-full justify-start flex-col items-start gap-4"
                            )}
                          >
                            <div className="flex w-full justify-start items-start flex-row gap-4">
                              <img
                                loading="lazy"
                                src={child.icon}
                                style={{
                                  height: "18px",
                                  width: "18px",
                                }}
                                alt="Logo Image"
                              />
                              <div className="flex w-full justify-start items-start flex-col gap-1">
                                <div className="navbar-child-item-heading flex justify-start items-start flex-row gap-1 w-full text-start">
                                  <div>{child.name}</div>
                                  {child.href === "#" && (
                                    <>
                                      <div>
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="14"
                                          height="14"
                                          viewBox="0 0 20 20"
                                          fill="none"
                                        >
                                          <path
                                            d="M5.91784 8.33333H5.83366V6.66667C5.83366 4.36548 7.69914 2.5 10.0003 2.5C12.3015 2.5 14.167 4.36548 14.167 6.66667V8.33333H14.0828M10.0003 11.6667V13.3333M15.8337 12.5C15.8337 15.7217 13.222 18.3333 10.0003 18.3333C6.77866 18.3333 4.16699 15.7217 4.16699 12.5C4.16699 9.27834 6.77866 6.66667 10.0003 6.66667C13.222 6.66667 15.8337 9.27834 15.8337 12.5Z"
                                            stroke="#FF007A"
                                            stroke-width="2"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                          />
                                        </svg>
                                      </div>
                                    </>
                                  )}
                                </div>
                                <div className="navbar-child-item-sub-heading w-full text-start">
                                  {child.subHeading}
                                </div>
                              </div>
                            </div>
                          </button>
                        </MenuItem>
                      ))}
                    </MenuItems>
                  </Menu>
                ) : (
                  <div className="w-full flex">
                    <Link
                      href={item.href}
                      className={classNames(
                        item.current === "true"
                          ? "navbar-link-active text-[#FF007A]"
                          : "navbar-link hover:text-[#FF007A]",
                        "border rounded-md w-full text-start px-3 py-2"
                      )}
                    >
                      {item.name}
                    </Link>
                  </div>
                )}
              </li>
            ))}

            <li className="mb-2 bg-white w-full">
              <div className="w-full flex">
                <Link
                  href={"https://www.payin4.com"}
                  target="_blank"
                  className={classNames(
                    "navbar-link hover:text-[#FF007A] border rounded-md w-full text-start px-3 py-2"
                  )}
                >
                  Pay In 4
                </Link>
              </div>
            </li>

            <li className="mb-2 mt-5 bg-white w-full">
              <Link
                target="_blank"
                href="https://b2b.harvv.com/"
                className="navbar-login-button w-full border flex justify-center items-center"
              >
                Log In
              </Link>
            </li>
            <li className="mb-2 bg-white w-full">
              <Link
                target="_blank"
                href="https://b2b.harvv.com/register"
                className="navbar-sign-up-button w-full flex justify-center items-center"
              >
                Sign Up
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Overlay for blurring background */}
      {isOpen && (
        <div
          onClick={toggleDrawer}
          className="fixed inset-0 z-30 bg-black bg-opacity-50 backdrop-blur-sm"
        ></div>
      )}
    </>
  );
}

export default Navbar;
