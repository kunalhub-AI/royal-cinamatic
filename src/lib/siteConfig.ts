export const siteConfig = {
  contactNumbers: ["9175212419"],
  enquiryEmail: "royalcinematic01@gmail.com",
  aboutImage1: "",
  aboutImage2: "",
  social: {
    instagram:
      "https://www.instagram.com/royal_visuals_and_ads?bqrl=Mm51Y3Q0Mnd4cHQ3",
    youtube: "https://youtube.com/@royalmediahouse-m6x?si=Xm1BuPgwVGZ4ZbVc",
  },
  getAboutImage: (url: string) =>
    url?.trim()
      ? url
      : "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
};
