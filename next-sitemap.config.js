const config = {
  siteUrl: "https://harvv.com",

  generateRobotsTxt: true,

  robotsTxtOptions: {
    policies: [
      { userAgent: "*", disallow: "/private/" },

      { userAgent: "*", allow: "/" },
    ],
  },
};

module.exports = config;
