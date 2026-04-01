export const siteConfig = {
  contactNumbers: ["9175212419", "9921139862"],
  enquiryEmail: "royalcinematic50@gmail.com",
  aboutImage1: "",
  aboutImage2: "",
  getAboutImage: (url: string) =>
    url?.trim()
      ? url
      : "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
};
