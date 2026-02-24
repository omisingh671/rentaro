import type { Enquiry } from "./types";
import { ENTRY_IDS } from "./constants";

const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLScbIJOYCJoK2KfpZXi3xUNbqCtLZHXsZ04WA2xnjJktdcjoAg/formResponse";

export const createEnquiry = async (payload: Enquiry): Promise<void> => {
  const formData = new FormData();

  formData.append(ENTRY_IDS.name, payload.name);
  formData.append(ENTRY_IDS.email, payload.email);
  formData.append(ENTRY_IDS.phone, payload.contactNumber);
  formData.append(ENTRY_IDS.message, payload.message);

  await fetch(GOOGLE_FORM_ACTION, {
    method: "POST",
    body: formData,
    mode: "no-cors",
  });
};
