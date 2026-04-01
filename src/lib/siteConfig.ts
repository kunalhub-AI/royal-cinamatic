export const siteConfig = {
  contactNumbers: ["9175212419", "9921139862"],
  enquiryEmail: "royalcinematic50@gmail.com",
  aboutImage1: "",
  aboutImage2: "",
  social: {
    instagram:
      "https://www.instagram.com/royal__cinematic_?igsh=Mm51Y3Q0Mnd4cHQ3",
    youtube: "https://youtube.com/@royal_cinematic1?si=WnY8WIjbGl2xVV6P",
  },
  getAboutImage: (url: string) =>
    url?.trim()
      ? url
      : "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
};
