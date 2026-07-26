import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "HubVideo Terms of Service — user responsibilities, intellectual property, limitation of liability, and the terms governing your use of our video streaming platform.",
  alternates: { canonical: "https://hubvideo.online/terms" },
  openGraph: {
    title: "Terms of Service | HubVideo",
    description:
      "User responsibilities, intellectual property, limitation of liability, and the terms governing your use of HubVideo.",
    url: "https://hubvideo.online/terms",
  },
};

const SECTIONS = [
  {
    id: "agreement",
    title: "1. Agreement to Terms",
    body: [
      "These Terms of Service (\u201cTerms\u201d, \u201cAgreement\u201d) constitute a legally binding agreement between you (\u201cyou\u201d, \u201cyour\u201d, or \u201cUser\u201d) and HubVideo (\u201cwe\u201d, \u201cus\u201d, \u201cour\u201d, or the \u201cCompany\u201d) governing your access to and use of hubvideo.online (the \u201cSite\u201d) and any content, features, or services offered through the Site.",
      "By accessing or using the Site, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree with any part of these Terms, you must not access or use the Site. Your continued use of the Site constitutes your ongoing acceptance of these Terms.",
      "You represent and warrant that you are at least 13 years of age (or the age of digital consent in your jurisdiction) and that you have the legal capacity to enter into this Agreement. If you are using the Site on behalf of an organization, you represent that you have authority to bind that organization to these Terms.",
    ],
  },
  {
    id: "use-of-service",
    title: "2. Use of the Service",
    body: [
      "We grant you a limited, non-exclusive, non-transferable, revocable license to access and use the Site for personal, non-commercial purposes, subject to your compliance with these Terms. You may not use the Site for any unlawful purpose or in any way that could damage, disable, overburden, or impair the Site.",
      "You agree not to: (a) use the Site in violation of applicable laws or regulations; (b) infringe the intellectual property or other rights of any party; (c) upload, post, or transmit viruses, malware, or any other malicious code; (d) collect or harvest personal data of other users; (e) interfere with or disrupt the Site's servers, networks, or security features; (f) attempt to gain unauthorized access to any portion of the Site; (g) use automated means (including bots, scrapers, or spiders) to access the Site without our prior written consent; or (h) reverse engineer, decompile, or disassemble any portion of the Site.",
      "We reserve the right to suspend or terminate your access to the Site at any time, without notice, for any reason, including violation of these Terms.",
    ],
  },
  {
    id: "user-responsibilities",
    title: "3. User Responsibilities",
    body: [
      "You are solely responsible for your conduct while using the Site and for any content you submit, post, or transmit. You agree to provide accurate and complete information when requested and to update such information as necessary to keep it accurate.",
      "You are responsible for maintaining the confidentiality of any account credentials associated with your use of the Site and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account or any other security breach.",
      "You agree to use the Site in a manner that is respectful of other users and does not engage in harassment, hate speech, discrimination, or any other conduct that could be considered objectionable or harmful. We do not tolerate abuse of any kind and will take appropriate action against users who violate this standard.",
    ],
  },
  {
    id: "intellectual-property",
    title: "4. Intellectual Property",
    body: [
      "The Site and its entire contents, including but not limited to text, graphics, logos, images, audio, video, software, and the overall look and feel, are owned by HubVideo or its licensors and are protected by copyright, trademark, patent, trade secret, and other intellectual property laws.",
      "You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or use any content from the Site without our prior written consent, except as permitted by applicable law or as explicitly authorized through the Site's functionality.",
      "Any trademarks, service marks, or trade names used on the Site are the property of their respective owners. Your use of the Site does not grant you any right, title, or interest in such marks. All rights not expressly granted to you in these Terms are reserved by HubVideo and its licensors.",
      "If you believe that any content on the Site infringes your intellectual property rights, please submit a notice to legal@hubvideo.online with a description of the allegedly infringing material and your contact information. We will respond to valid notices in accordance with applicable law.",
    ],
  },
  {
    id: "user-content",
    title: "5. User Content",
    body: [
      "If the Site allows you to submit, post, or transmit content (such as comments, feedback, or messages through the contact form), you retain ownership of your content. By submitting content, you grant us a worldwide, non-exclusive, royalty-free, sublicensable, and transferable license to use, reproduce, distribute, modify, adapt, and display such content for the purpose of operating and improving the Site.",
      "You represent and warrant that you own or have the necessary rights to submit your content and that your content does not violate the rights of any third party, including intellectual property, privacy, or publicity rights. You are solely responsible for your content.",
      "We reserve the right to remove or modify any user content at any time, without notice, if we believe it violates these Terms or is otherwise objectionable.",
    ],
  },
  {
    id: "third-party-content",
    title: "6. Third-Party Content and Links",
    body: [
      "The Site may contain or link to third-party content, websites, or services that we do not own or control. We do not endorse or assume any responsibility for third-party content, and your interactions with third-party sites are solely between you and the third party.",
      "When you click on an external link (such as the \u201cWatch Full Video\u201d button, which opens hubvideo.online in a new tab), you are subject to that third party's terms of service and privacy policy. We encourage you to review the terms and policies of any third-party site you visit.",
    ],
  },
  {
    id: "disclaimers",
    title: "7. Disclaimers",
    body: [
      "The Site is provided on an \u201cas is\u201d and \u201cas available\u201d basis, without warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, non-infringement, or course of performance.",
      "We do not warrant that the Site will be uninterrupted, error-free, secure, or that defects will be corrected. We do not warrant that the results obtained from the use of the Site will be accurate or reliable. You use the Site at your own risk.",
      "Any content accessed, downloaded, or otherwise obtained through the Site is done at your own discretion and risk, and you are solely responsible for any damage to your device or loss of data that results from such activity.",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "8. Limitation of Liability",
    body: [
      "To the maximum extent permitted by applicable law, in no event shall HubVideo, its affiliates, directors, officers, employees, agents, or licensors be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation lost profits, lost revenues, lost data, or lost business opportunities, arising out of or in connection with your access to or use of, or inability to access or use, the Site.",
      "Our total aggregate liability for any claims arising out of or relating to these Terms or the Site shall not exceed the greater of (a) the amount you have paid us, if any, in the past 12 months, or (b) USD $100. This limitation applies regardless of the form of action, whether in contract, tort (including negligence), strict liability, or any other legal theory.",
      "Some jurisdictions do not allow the exclusion or limitation of certain damages, so some of the above limitations may not apply to you. In such jurisdictions, our liability is limited to the maximum extent permitted by law.",
    ],
  },
  {
    id: "indemnification",
    title: "9. Indemnification",
    body: [
      "You agree to indemnify, defend, and hold harmless HubVideo, its affiliates, and their respective directors, officers, employees, and agents from and against any and all claims, liabilities, damages, losses, and expenses (including reasonable attorneys' fees) arising out of or in connection with: (a) your use of the Site; (b) your violation of these Terms; (c) your violation of any third-party rights, including intellectual property rights; or (d) your user content.",
      "We reserve the right, at our own expense, to assume the exclusive defense and control of any matter otherwise subject to indemnification by you, in which case you will cooperate with us in asserting any available defenses. You may not settle any matter without our prior written consent.",
    ],
  },
  {
    id: "termination",
    title: "10. Termination",
    body: [
      "We may terminate or suspend your access to the Site at any time, without notice, for any reason, including if we believe you have violated these Terms. Upon termination, all licenses and rights granted to you under these Terms will immediately cease.",
      "You may stop using the Site at any time. If you wish to delete any personal data we hold about you, please contact us at privacy@hubvideo.online. Sections of these Terms that by their nature should survive termination (including intellectual property, disclaimers, limitation of liability, and indemnification) will continue to apply after termination.",
    ],
  },
  {
    id: "governing-law",
    title: "11. Governing Law and Dispute Resolution",
    body: [
      "These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which HubVideo is registered, without regard to its conflict of law provisions. You and we agree to submit to the personal jurisdiction of the courts located in that jurisdiction for any actions arising out of or relating to these Terms or the Site.",
      "Before filing a claim, you and we agree to attempt to resolve any dispute informally. If we cannot resolve the dispute within 30 days, either party may pursue formal dispute resolution. Any claim or dispute must be brought within one (1) year after the cause of action arose, or it is permanently barred.",
    ],
  },
  {
    id: "changes",
    title: "12. Changes to These Terms",
    body: [
      "We may modify these Terms at any time. When we do, we will update the \u201cLast updated\u201d date at the bottom of this page. We encourage you to review these Terms periodically to stay informed of any changes.",
      "Your continued use of the Site after we post any changes constitutes your acceptance of the updated Terms. If you do not agree to the updated Terms, you must stop using the Site.",
    ],
  },
  {
    id: "contact",
    title: "13. Contact Information",
    body: [
      "If you have any questions, concerns, or notices regarding these Terms, please contact us using the details below. We are committed to addressing inquiries promptly and professionally.",
      "Email: legal@hubvideo.online\nContact page: hubvideo.online/contact\nMailing address: HubVideo, Attn: Legal Department, [Registered Business Address].",
      "We aim to respond to all legitimate inquiries within 5 business days. For urgent legal matters, please mark your email as \u201cURGENT\u201d in the subject line.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-950 via-indigo-950 to-purple-950 text-white">
      {/* Subtle aurora background overlay */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(56,189,248,0.25), transparent 40%), radial-gradient(circle at 80% 80%, rgba(236,72,153,0.25), transparent 40%)",
        }}
      />

      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-6 py-16 sm:px-8 sm:py-20"
      >
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 text-sm text-white/60">
            Last updated: July 26, 2026
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
        </header>

        {/* TOC */}
        <nav
          aria-label="Table of contents"
          className="mb-12 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
        >
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
            Contents
          </h2>
          <ul className="grid gap-1 text-sm">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-white/70 transition-colors hover:text-sky-300"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sections */}
        <div className="space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-20">
              <h2 className="mb-4 text-2xl font-semibold text-white">
                {s.title}
              </h2>
              <div className="space-y-4">
                {s.body.map((p, i) => (
                  <p
                    key={i}
                    className="text-sm leading-relaxed text-white/75 sm:text-base"
                  >
                    {p.split("\n").map((line, j) => (
                      <span key={j} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Back to top */}
        <div className="mt-16 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/10"
          >
            ← Back to Home
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
