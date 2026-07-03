import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { BuilderComponent, builder, useIsPreviewing } from "@builder.io/react";
import DefaultErrorPage from "next/error";
import Head from "next/head";
import "../builder-registry";
import Intercom from "@intercom/messenger-js-sdk";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY);

// Define a function that fetches the Builder
// content for a given page
export const getStaticProps = async ({ params }) => {
  // Fetch the builder content for the given page
  const page = await builder
    .get("page", {
      userAttributes: {
        urlPath: "/" + (params?.page?.join("/") || ""),
      },
    })
    .toPromise();

  // Return the page content as props
  return {
    props: {
      page: page || null,
    },
    // Revalidate the content every 5 seconds
    revalidate: 5,
  };
};

// Define a function that generates the
// static paths for all pages in Builder
export async function getStaticPaths() {
  // Get a list of all pages in Builder
  const pages = await builder.getAll("page", {
    // We only need the URL field
    fields: "data.url",
    options: { noTargeting: true },
  });

  // Generate the static paths for all pages in Builder
  return {
    paths: pages
      .map((page) => String(page.data?.url))
      .filter((url) => url !== "/"),
    fallback: "blocking",
  };
}

// Define the Page component
export default function Page({ page }) {
  const router = useRouter();
  const isPreviewing = useIsPreviewing();

  // If the page content is not available
  // and not in preview mode, show a 404 error page
  if (!page && !isPreviewing) {
    return <DefaultErrorPage statusCode={404} />;
  }

  // If the page content is available, render
  // the BuilderComponent with the page content

  // Intercom

  Intercom({
    app_id: "x0rqrhbo",
  });

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag("js", new Date());
    gtag("config", "G-Z1GRBP9RYT");
  }, []);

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

        {/* <!-- Google tag (gtag.js) --> */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-Z1GRBP9RYT"
        ></script>
      </Head>
      {/* Render the Builder page */}
      <h1 className="hidden">Harvv Financing - Factor Now, Pay Later</h1>
      <h2 className="hidden">Harvv Financing - Factor Now, Pay Later</h2>
      <BuilderComponent model="page" content={page || undefined} />
    </>
  );
}
