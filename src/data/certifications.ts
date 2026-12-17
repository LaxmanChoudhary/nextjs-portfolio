export type Certification = {
  title: string;
  issuer: string;
  /** Optional display date, e.g. "Dec 2026". */
  issued?: string;
  /** Optional public certificate/credential URL. */
  credentialUrl?: string;
};

export const certifications: Certification[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    // issued: "Dec 2026",
    // credentialUrl: "https://www.credly.com/badges/...",
  },
];
