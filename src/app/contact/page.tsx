import type { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with HubVideo. Send us your questions, feedback, or partnership inquiries. We respond within 1-2 business days.",
  alternates: { canonical: "https://hubvideo.online/contact" },
  openGraph: {
    title: "Contact | HubVideo",
    description: "Get in touch with HubVideo. We respond within 1-2 business days.",
    url: "https://hubvideo.online/contact",
  },
};

export default function ContactPage() {
  return <ContactForm />;
}
