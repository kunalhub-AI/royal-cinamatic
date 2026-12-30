type InquiryData = {
  planName: string;
  name: string;
  email?: string;
  phone?: string;
  eventDate: string;
  addOns: string[];
  description: string;
};

export async function submitInquiry(_data: InquiryData) {
  return { success: true };
}
