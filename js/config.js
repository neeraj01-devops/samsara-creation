/**
 * Centralized Brand & Instagram Configuration — Samsara Creation
 * --------------------------------------------------------------------------
 * Edit this file to update the Instagram URL, studio location, or connect
 * a future enquiry form submission API endpoint.
 */

window.INSTAGRAM_URL =
  "https://www.instagram.com/samsara_creation?gwpx=MTBmMXI1MjNjNjFwcg==";

window.SITE_CONFIG = {
  // Brand Identity
  brandName: "Samsara Creation",
  brandTagline: "HANDMADE WOOLEN & CROCHET ATELIER",
  brandDescription:
    "Thoughtfully handcrafted woolen creations, heirloom amigurumi dolls, colorful rings, hair accessories, mini bags, and charming keepsakes made stitch by stitch.",

  // Official Branding Assets
  logoPath: "assets/logo/logo.png",
  faviconPath: "assets/logo/fevicon.png",

  // Business Location (only location displayed)
  businessLocation: "Gurugram, Haryana, India",

  // Official Instagram
  instagramUrl: window.INSTAGRAM_URL,
  instagramHandle: "@samsara_creation",

  // Future Enquiry Form API Integration
  // Provide an HTTP POST endpoint URL when connecting a backend form service.
  // Leave empty ("") while running as a static frontend.
  enquiryEndpoint: "",

  // Copyright
  copyrightYear: new Date().getFullYear()
};
