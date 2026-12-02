// Interim notices for the footer's legal links. They state only what the site does today and are marked noindex
// (src/seo/meta.ts) until the full policies are written and reviewed by counsel.
export type LegalDoc = { title: string; updated: string; sections: { heading: string; text: string[] }[] };

const CONTACT = "Questions or requests can be sent to info@adeptgic.com.";

export const LEGAL: Record<string, LegalDoc> = {
  "/privacy": {
    title: "Privacy notice",
    updated: "2 December 2026",
    sections: [
      {
        heading: "What we collect",
        text: [
          "When you send an enquiry through the contact form we receive the details you enter: your name, work email, company, the service you are interested in, your message and your expected start date.",
          "Form submissions are processed by our hosting provider, Netlify, and delivered to info@adeptgic.com.",
        ],
      },
      { heading: "How we use it", text: ["We use enquiry details only to reply to you and to discuss the services you asked about. We do not sell personal information."] },
      { heading: "Your choices", text: [`You can ask us to access, correct or delete the details you sent. ${CONTACT}`] },
      { heading: "Full policy", text: ["A full privacy policy is being finalised and will replace this notice."] },
    ],
  },
  "/terms": {
    title: "Terms of use",
    updated: "2 December 2026",
    sections: [
      { heading: "Using this site", text: ["The content on adeptgic.com describes Adept GIC's services for general information. Dataset volumes and specifications are confirmed with documentation during quoting.", "Services are provided under a separate written agreement with each client."] },
      { heading: "Full terms", text: [`Full terms of use are being finalised and will replace this notice. ${CONTACT}`] },
    ],
  },
  "/cookies": {
    title: "Cookie notice",
    updated: "2 December 2026",
    sections: [
      { heading: "Cookies on this site", text: ["This site does not currently set advertising or analytics cookies. If that changes, this notice will be updated and you will be asked for consent where required."] },
      { heading: "Questions", text: [CONTACT] },
    ],
  },
  "/accessibility": {
    title: "Accessibility",
    updated: "2 December 2026",
    sections: [
      { heading: "Our approach", text: ["We aim for this site to meet WCAG 2.2 level AA: keyboard navigation, visible focus, text alternatives for images, sufficient contrast, and respect for reduced-motion settings."] },
      { heading: "Report a barrier", text: [`If something on the site is hard to use, tell us what you were trying to do and we will help. ${CONTACT}`] },
    ],
  },
};
