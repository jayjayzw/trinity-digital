import portfolioChurch from "@/assets/portfolio-church.jpg";
import portfolioSchool from "@/assets/portfolio-school.jpg";
import portfolioShop from "@/assets/portfolio-shop.jpg";

export const portfolioItems = [
  {
    slug: "church",
    title: "Grace Community Church",
    category: "Church Website",
    description:
      "A welcoming digital home for a growing congregation, featuring sermon archives, event calendars, and online giving.",
    image: portfolioChurch,
    features: [
      "Sermon archive",
      "Online giving",
      "Events calendar",
      "Prayer request form",
    ],
  },
  {
    slug: "school",
    title: "Bright Horizons Academy",
    category: "School Portal",
    description:
      "An intuitive school platform for communication, learning resources, and parent engagement.",
    image: portfolioSchool,
    features: [
      "Parent portal",
      "Announcements",
      "Student resources",
      "Grade updates",
    ],
  },
  {
    slug: "business",
    title: "The Corner Market",
    category: "Local Business",
    description:
      "A modern online presence for a neighborhood business with strong branding and customer-friendly design.",
    image: portfolioShop,
    features: [
      "Product showcase",
      "Online orders",
      "Business information",
      "Customer contact tools",
    ],
  },
];