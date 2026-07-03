import { builder, Builder } from "@builder.io/react";
import dynamic from "next/dynamic";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY);

Builder.registerComponent(
  dynamic(() => import("./components/common/Navbar")),
  {
    name: "Navbar",
    inputs: [
      {
        name: "activePage",
        type: "longText",
      },
      {
        name: "navBarArray",
        type: "longText",
      },
      {
        name: "logoDynamicPayIn4",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/HomePage-Components/HomePage-ContactUs")),
  {
    name: "HomePageContactUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "subHeading",
        type: "longText",
      },
      {
        name: "ls1Heading",
        type: "longText",
      },
      {
        name: "ls1SubHeading",
        type: "longText",
      },
      {
        name: "ls2Heading",
        type: "longText",
      },
      {
        name: "ls2SubHeading",
        type: "longText",
      },
      {
        name: "ls3Heading",
        type: "longText",
      },
      {
        name: "ls3SubHeading",
        type: "longText",
      },
      {
        name: "ls4Heading",
        type: "longText",
      },
      {
        name: "ls4SubHeading",
        type: "longText",
      },
      {
        name: "rsHeading",
        type: "longText",
      },
      {
        name: "rsSubHeading",
        type: "longText",
      },
      {
        name: "rsButtonText",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/HomePage-Components/HomePage-Footer")),
  {
    name: "HomePageFooter",
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/HomePage-Components/HomePage-IndustriesSection")
  ),
  {
    name: "HomePageIndustriesSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "subHeading",
        type: "longText",
      },
      {
        name: "industries",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/HomePage-Components/HomePage-QBO-Button")),
  {
    name: "HomePageQBOButton",
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/HomePage-Components/HomePage-Testimonials")
  ),
  {
    name: "HomePageTestimonials",
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/HomePage-Components/HomePage-TransFormBusiness")
  ),
  {
    name: "HomePageTransFormBusiness",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "subHeading",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "image",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/HomePage-Components/HomePage-WhyChooseUs")
  ),
  {
    name: "HomePageWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "subHeading",
        type: "longText",
      },
      {
        name: "ls1Heading",
        type: "longText",
      },
      {
        name: "ls1SubHeading",
        type: "longText",
      },
      {
        name: "ls2Heading",
        type: "longText",
      },
      {
        name: "ls2SubHeading",
        type: "longText",
      },
      {
        name: "ls3Heading",
        type: "longText",
      },
      {
        name: "ls3SubHeading",
        type: "longText",
      },
      {
        name: "rs1Heading",
        type: "longText",
      },
      {
        name: "rs1Image",
        type: "longText",
      },
      {
        name: "rs1SubHeading",
        type: "longText",
      },
      {
        name: "rs2Heading",
        type: "longText",
      },
      {
        name: "rs2SubHeading",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/HomePage-Components/HomePage-WhyHarvv")),
  {
    name: "HomePageWhyHarvv",
    inputs: [
      {
        name: "coloredHeading",
        type: "longText",
      },
      {
        name: "simpleHeading",
        type: "longText",
      },
      {
        name: "services",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/HomePage-Components/HomePage-Slider1")),
  {
    name: "HomePageSlider1",
    inputs: [
      {
        name: "imagesArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/HomePage-Components/HomePage-HeroSection")
  ),
  {
    name: "HomePageHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "subHeading",
        type: "longText",
      },
      {
        name: "industries",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/common/Footer")),
  {
    name: "Footer",
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Pricing-Components/Pricing-GetConsultation")
  ),
  {
    name: "PricingGetConsultation",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Pricing-Components/Pricing-HeroSection")),
  {
    name: "PricingHeroSection",
    inputs: [
      {
        name: "tabs1Array",
        type: "longText",
      },
      {
        name: "tabs2Array",
        type: "longText",
      },
      {
        name: "tabs3Array",
        type: "longText",
      },
      {
        name: "headingLine1",
        type: "longText",
      },
      {
        name: "headingLine2",
        type: "longText",
      },
      {
        name: "standardPlanIncludes",
        type: "longText",
      },
      {
        name: "whiteLabelPlanIncludes",
        type: "longText",
      },
      {
        name: "erpPlanIncludes",
        type: "longText",
      },
      {
        name: "standardPlan",
        type: "longText",
      },
      {
        name: "whiteLabelPlan",
        type: "longText",
      },
      {
        name: "erpPlan",
        type: "longText",
      },
      {
        name: "modalHeading",
        type: "longText",
      },
      {
        name: "modalBenefitsHeading",
        type: "longText",
      },
      {
        name: "modalBenefitsArray",
        type: "longText",
      },
      {
        name: "modalButtonText",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/CustomerSupport-Components/CS-ContactUs")),
  {
    name: "CSContactUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "subHeading",
        type: "longText",
      },
      {
        name: "ls1Heading",
        type: "longText",
      },
      {
        name: "ls1SubHeading",
        type: "longText",
      },
      {
        name: "ls2Heading",
        type: "longText",
      },
      {
        name: "ls2SubHeading",
        type: "longText",
      },
      {
        name: "ls3Heading",
        type: "longText",
      },
      {
        name: "ls3SubHeading",
        type: "longText",
      },
      {
        name: "ls4Heading",
        type: "longText",
      },
      {
        name: "ls4SubHeading",
        type: "longText",
      },
      {
        name: "rsHeading",
        type: "longText",
      },
      {
        name: "rsSubHeading",
        type: "longText",
      },
      {
        name: "rsButtonText",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/CustomerSupport-Components/CS-HeroSection")
  ),
  {
    name: "CSHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/CustomerSupport-Components/CS-LiveChatSection")
  ),
  {
    name: "CSLiveChatSection",
    inputs: [
      {
        name: "image",
        type: "longText",
      },
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/AboutUs-Components/AboutUs-BigPicture")),
  {
    name: "AboutUsBigPicture",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "section1Heading",
        type: "longText",
      },
      {
        name: "section1SubHeading",
        type: "longText",
      },
      {
        name: "section2Heading",
        type: "longText",
      },
      {
        name: "section2SubHeading",
        type: "longText",
      },
      {
        name: "section3Heading",
        type: "longText",
      },
      {
        name: "section3SubHeading",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/AboutUs-Components/AboutUs-CEOMessage")),
  {
    name: "AboutUsCEOMessage",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "image",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "subHeading",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/AboutUs-Components/AboutUs-HeroSection")),
  {
    name: "AboutUsHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/AboutUs-Components/AboutUs-History")),
  {
    name: "AboutUsHistory",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "para1",
        type: "longText",
      },
      {
        name: "para2",
        type: "longText",
      },
      {
        name: "para3",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/AboutUs-Components/AboutUs-Slider")),
  {
    name: "AboutUsSlider",
    inputs: [
      {
        name: "heading",
        type: "longText",
      },
      {
        name: "imagesArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/PowerSports-Components/PS-HeroSection")),
  {
    name: "PSHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
      {
        name: "buttonText2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "buttonText3",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/PowerSports-Components/PS-OverComing-Section")
  ),
  {
    name: "PSOverComingSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/PowerSports-Components/PS-Testimonials")),
  {
    name: "PSTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/PowerSports-Components/PS-WhyChooseUs")),
  {
    name: "PSWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Solar-Components/Solar-GetStarted")),
  {
    name: "SolarGetStarted",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Solar-Components/Solar-HeroSection")),
  {
    name: "SolarHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Solar-Components/Solar-Testimonials")),
  {
    name: "SolarTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Solar-Components/Solar-WhyChooseUs")),
  {
    name: "SolarWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/FAQs-Components/FAQs-GetSarted")),
  {
    name: "FAQsGetStarted",
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/FAQs-Components/FAQs-HeroSection")),
  {
    name: "FAQsHeroSection",
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/FAQs-Components/FAQs-Questions")),
  {
    name: "FAQsQuestions",
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/T&C-Components/TAC-Content")),
  {
    name: "TACContent",
    inputs: [
      {
        name: "termsAndConditions",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/T&C-Components/TAC-HeroSection")),
  {
    name: "TACHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/PrivacyPolicy-Components/PP-Content")),
  {
    name: "PPContent",
    inputs: [
      {
        name: "privacyPolicyContent",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/PrivacyPolicy-Components/PP-HeroSection")),
  {
    name: "PPHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/PPA-Components/PPA-Content")),
  {
    name: "PPAContent",
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/PPA-Components/PPA-HeroSection")),
  {
    name: "PPAHeroSection",
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/All-Industries-Components/Industries-HeroSection")
  ),
  {
    name: "IndustriesHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/All-Industries-Components/Industries-ListSection")
  ),
  {
    name: "IndustriesListSection",
    inputs: [
      {
        name: "industries",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/HealthCare-Components/HC-HeroSection")),
  {
    name: "HealthCareHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/HealthCare-Components/HC-Testimonials")),
  {
    name: "HealthCareTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/HealthCare-Components/HC-WhyChooseUs")),
  {
    name: "HealthCareWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/CPG-Components/CPG-HeroSection")),
  {
    name: "CPGHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/CPG-Components/CPG-Testimonials")),
  {
    name: "CPGTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/CPG-Components/CPG-WhyChooseUs")),
  {
    name: "CPGWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Construction-Components/Cons-HeroSection")
  ),
  {
    name: "ConsHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Construction-Components/Cons-Testimonials")
  ),
  {
    name: "ConsTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Construction-Components/Cons-WhyChooseUs")
  ),
  {
    name: "ConsWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Retailer-Components/Retailer-HeroSection")
  ),
  {
    name: "RetailerHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Retailer-Components/Retailer-Testimonials")
  ),
  {
    name: "RetailerTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Retailer-Components/Retailer-WhyChooseUs")
  ),
  {
    name: "RetailerWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Techology-Components/Tech-HeroSection")),
  {
    name: "TechHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Techology-Components/Tech-Testimonials")),
  {
    name: "TechTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Techology-Components/Tech-WhyChooseUs")),
  {
    name: "TechWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Agriculture-Components/Agri-HeroSection")),
  {
    name: "AgriHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Agriculture-Components/Agri-Testimonials")
  ),
  {
    name: "AgriTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Agriculture-Components/Agri-WhyChooseUs")),
  {
    name: "AgriWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Automotive-Components/Auto-HeroSection")),
  {
    name: "AutoHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Automotive-Components/Auto-Testimonials")),
  {
    name: "AutoTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Automotive-Components/Auto-WhyChooseUs")),
  {
    name: "AutoWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Fashion-Components/Fashion-HeroSection")),
  {
    name: "FashionHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Fashion-Components/Fashion-Testimonials")),
  {
    name: "FashionTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Fashion-Components/Fashion-WhyChooseUs")),
  {
    name: "FashionWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Hospitality-Components/Hosp-HeroSection")),
  {
    name: "HospHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Hospitality-Components/Hosp-Testimonials")
  ),
  {
    name: "HospTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/Hospitality-Components/Hosp-WhyChooseUs")),
  {
    name: "HospWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "heading8",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
      {
        name: "buttonText2",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/D2CRetail-Components/D2C-HeroSection")),
  {
    name: "D2CHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/D2CRetail-Components/D2C-Testimonials")),
  {
    name: "D2CTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/D2CRetail-Components/D2C-WhyChooseUs")),
  {
    name: "D2CWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "heading8",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
      {
        name: "buttonText2",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Logistics-Components/Logistics-HeroSection")
  ),
  {
    name: "LogisticsHeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Logistics-Components/Logistics-Testimonials")
  ),
  {
    name: "LogisticsTestimonials",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "reviewsArray",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() =>
    import("./components/Logistics-Components/Logistics-WhyChooseUs")
  ),
  {
    name: "LogisticsWhyChooseUs",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "image1",
        type: "longText",
      },
      {
        name: "image2",
        type: "longText",
      },
      {
        name: "heading4",
        type: "longText",
      },
      {
        name: "heading5",
        type: "longText",
      },
      {
        name: "heading6",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
      {
        name: "heading7",
        type: "longText",
      },
      {
        name: "heading8",
        type: "longText",
      },
      {
        name: "optionsArray2",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
      {
        name: "buttonText2",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/PayIn4-Components/PI4-HeroSection")),
  {
    name: "PI4HeroSection",
    inputs: [
      {
        name: "heading1",
        type: "longText",
      },
      {
        name: "heading2",
        type: "longText",
      },
      {
        name: "heading3",
        type: "longText",
      },
      {
        name: "buttonText1",
        type: "longText",
      },
      {
        name: "buttonText2",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/PayIn4-Components/PI4-GetStarted")),
  {
    name: "PI4GetStarted",
    inputs: [
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/PayIn4-Components/PI4-IndustriesSection")),
  {
    name: "PI4IndustriesSection",
    inputs: [
      {
        name: "heading",
        type: "longText",
      },
      {
        name: "optionsArray",
        type: "longText",
      },
      {
        name: "buttonText",
        type: "longText",
      },
    ],
  }
);

Builder.registerComponent(
  dynamic(() => import("./components/PayIn4-Components/PI4-HowItWorks")),
  {
    name: "PI4HowItWorks",
    inputs: [
      {
        name: "image",
        type: "longText",
      },
      {
        name: "heading",
        type: "longText",
      },
      {
        name: "step1",
        type: "longText",
      },
      {
        name: "step2",
        type: "longText",
      },
      {
        name: "step3",
        type: "longText",
      },
      {
        name: "step4",
        type: "longText",
      },
    ],
  }
);
