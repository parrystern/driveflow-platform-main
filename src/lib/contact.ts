export const CONTACT = {
  address: "1175 E Interstate 65 Service Rd S, Mobile, AL 36606",
  salesPhone: "+12054992170",
  salesPhoneDisplay: "+1 (205) 499-2170",
  supportPhone: "+12062954458",
  supportPhoneDisplay: "+1 (206) 295-4458",
  email: "autonation127@gmail.com",
  whatsapp: "12054992170",
  whatsappUrl: "https://wa.me/12054992170",
  mapEmbed:
    "https://www.google.com/maps?q=1175+E+Interstate+65+Service+Rd+S,+Mobile,+AL+36606&output=embed",
  mapDirections:
    "https://www.google.com/maps/dir/?api=1&destination=1175+E+Interstate+65+Service+Rd+S,+Mobile,+AL+36606",
};

export const waLink = (msg: string) =>
  `${CONTACT.whatsappUrl}?phone=${CONTACT.whatsapp}&text=${encodeURIComponent(msg)}&type=phone_number&app_absent=0`;

export const mailLink = (subject: string, body = "") =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;