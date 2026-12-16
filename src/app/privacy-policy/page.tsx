// import type { Metadata } from "next";
// import LegalPage, { type LegalSection } from "../components/legal-page";

// export const metadata: Metadata = {
//   title: "Privacy Policy | 2212",
//   description:
//     "How 2212 collects, uses, stores and protects personal information of students, parents and visitors.",
// };

// // TODO: replace with the registered legal name of the company that owns 2212
// const COMPANY = "TITO Engineering Products & Services (a proprietorship of Kaniselvam Paraman)";

// const sections: LegalSection[] = [
//   {
//     heading: "Who we are",
//     paragraphs: [
//       `This Privacy Policy explains how ${COMPANY} ("2212", "we", "us" or "our"), based at B4, Lumiers Enclave, #5/1092, Giri Nagar Main Road, Ramapuram, Chennai 600089, India, handles personal information when you use the 2212 website (2212.co.in), the 2212 web app, the DD Worksheets and the 2212 mobile app (the "Services"). For the purposes of Indian data protection law, we are the data fiduciary for the information described here.`,
//     ],
//   },
//   {
//     heading: "Information we collect",
//     paragraphs: ["We collect only what we need to run the Services. Depending on how you use 2212, this includes:"],
//     bullets: [
//       "Registration form details: full name, email address and mobile number, entered on the website's Register form.",
//       "Google sign-in details: when you choose \"Continue with Google\", we receive your name, email address, profile photo (if any) and a unique account ID from Google through Firebase Authentication. We never see your Google password.",
//       "Profile details: name, email, date of birth, parent or guardian name, mobile number, class, school, city and country, which you enter when you complete or edit your profile. Some fields may be optional when you first register.",
//       "Learning activity: the tests you attempt, your answers, scores, time taken, badges and score history shown on your Activity page.",
//       "Voice answers: if you use Voice mode, your spoken answer is captured through your microphone and sent to our speech-recognition provider to be converted into text (see section 4). You can use Keyboard mode instead.",
//       "Payment details: the order and payment reference, amount, status, date and the email used for payment. Card, UPI and bank details are entered on Razorpay's secure page and are not stored by us.",
//       "Book order details (when book orders are available): your delivery address and contact number.",
//       "Messages you send us: anything you share when you email or call us.",
//       "Technical and security information: browser type, device information, IP address and the result of our bot-protection (Cloudflare Turnstile) check, used to keep the Services secure and to prevent spam and abuse.",
//     ],
//   },
//   {
//     heading: "How we use your information",
//     bullets: [
//       "To create and manage your account, and to sign you in.",
//       "To provide the practice tests, record your scores and show your history.",
//       "To activate and manage paid access (for example the DD Web App and free worksheet downloads) and to process payments.",
//       "To send you confirmation emails (registration, payments, book orders) and to respond to your questions.",
//       "To deliver books you order.",
//       "To run competitions such as Ramanujan Day, and to identify qualifiers for scholarships and offers from partners.",
//       "To protect the Services against fraud, bots and misuse, and to fix errors and improve the Services.",
//       "To comply with legal obligations.",
//     ],
//     afterBullets: [
//       "We do not sell your personal information, and we do not show third-party advertising in the Services.",
//     ],
//   },
//   {
//     heading: "Voice recognition",
//     paragraphs: [
//       "When you answer by voice, your browser asks for permission to use the microphone. The audio of your answer is streamed to Deepgram, our speech-to-text provider, using a short-lived access token issued by our server, so that your answer can be turned into text and checked. Your browser may also use its own built-in speech recognition, which is handled by the browser provider under its own privacy policy.",
//       "The microphone is used only while a Voice-mode test is in progress. You can withdraw permission at any time in your browser or device settings, or choose Keyboard mode.",
//     ],
//   },
//   {
//     heading: "Children's privacy",
//     paragraphs: [
//       "2212 is meant for students of all ages, including young children, and the 2212 mobile app is suitable for children below 10 years. We handle the personal information of anyone under 18 with extra care.",
//     ],
//     bullets: [
//       "We ask for a parent or guardian's name and contact number, and we expect a parent or guardian to register a child, or to give consent for a child to use the Services.",
//       "We only collect information from children that is needed to provide the learning features, and we do not use children's information for tracking, behavioural monitoring or targeted advertising.",
//       "A parent or guardian can contact us at any time to see, correct or delete their child's information, or to withdraw consent.",
//       "If you believe a child has given us information without a parent or guardian's consent, please contact us and we will delete it.",
//     ],
//   },
//   {
//     heading: "Who we share information with",
//     paragraphs: [
//       "We share information only with service providers who help us run 2212, and only as needed for their service. They act on our instructions and must protect the information:",
//     ],
//     bullets: [
//       "Google and Firebase: sign-in, and storage of account, profile and learning data.",
//       "Razorpay: payment processing.",
//       "Deepgram: converting your voice answers into text.",
//       "Resend: sending confirmation and notification emails.",
//       "Cloudflare: bot protection and security checks on forms.",
//       "Our hosting and database providers: running the website and storing registration, payment and order records.",
//       "Courier partners: delivering book orders (your name, address and phone number).",
//       "Google Maps: shown on our Contact page. The map loads only when you choose to load it, and Google may then collect information under its own privacy policy.",
//     ],
//     afterBullets: [
//       "We may also disclose information if required by law, court order or a government authority, or to protect the rights, safety and security of our users, the public or the Services. If our business is ever merged or transferred, your information may move to the new owner, who must continue to protect it under this policy.",
//       "Details of competition winners (for example name, class and school) are shown publicly only with the consent of the winner or the parent or guardian.",
//     ],
//   },
//   {
//     heading: "Where your information is stored",
//     paragraphs: [
//       "Our service providers may store and process information on servers located outside India. By using the Services, you understand that your information may be transferred to and processed in those locations, and we take reasonable steps to ensure it stays protected.",
//     ],
//   },
//   {
//     heading: "Cookies and similar technologies",
//     paragraphs: [
//       "We use only the cookies and browser storage that are needed for the Services to work, for example to keep you signed in, to keep track of your access to paid features and downloads, and to run security checks. We do not use advertising cookies. You can clear or block cookies in your browser settings, but parts of the Services may then stop working.",
//     ],
//   },
//   {
//     heading: "How long we keep information",
//     bullets: [
//       "Account, profile and score history: for as long as your account exists, and for a reasonable period after, so that you can return to it.",
//       "Payment and order records: for as long as needed for accounting, tax and legal requirements.",
//       "Registration form enquiries and emails: for as long as needed to respond and to keep records of our communication with you.",
//     ],
//     afterBullets: [
//       "When information is no longer needed, we delete it or make it anonymous.",
//     ],
//   },
//   {
//     heading: "Your choices and rights",
//     paragraphs: ["You (or a parent or guardian, for a child) may ask us to:"],
//     bullets: [
//       "Tell you what personal information we hold about you and how it is used.",
//       "Correct or update inaccurate or incomplete information (you can also edit most profile details yourself on the Profile page).",
//       "Delete your personal information, subject to information we must keep by law (such as payment records).",
//       "Withdraw your consent for any use that relies on consent.",
//       "Raise a grievance about how your information is handled.",
//     ],
//     afterBullets: [
//       "Deleting your account from the Profile page deactivates it, which stops you from signing in but does not remove your data. To have your personal information permanently deleted, email us from your registered email address. We may need to verify your identity first, and we will respond within a reasonable time.",
//     ],
//   },
//   {
//     heading: "Security",
//     paragraphs: [
//       "We use reasonable technical and organisational safeguards to protect personal information, including encrypted connections (HTTPS), access controls, bot protection on forms, and payment handling through a certified payment partner. No system is completely secure, so we cannot guarantee absolute security. Please keep your Google account secure and contact us immediately if you suspect unauthorised use of your 2212 account.",
//     ],
//   },
//   {
//     heading: "Third-party links",
//     paragraphs: [
//       "The Services may link to other websites and social media pages (for example LinkedIn, Instagram and Facebook), as well as to the Google Play Store and the App Store. We are not responsible for the privacy practices of those sites, so please read their policies.",
//     ],
//   },
//   {
//     heading: "Changes to this Privacy Policy",
//     paragraphs: [
//       "We may update this Privacy Policy from time to time. We will change the \"Last updated\" date at the top of this page and, for significant changes, may also notify you on the website or by email. By continuing to use the Services after the changes take effect, you accept the updated policy.",
//     ],
//   },
//   {
//     heading: "Grievance and contact",
//     paragraphs: [
//       "If you have any question, request or complaint about this Privacy Policy or about your personal information, please contact us using the details below. We will acknowledge your message and respond within a reasonable time.",
//     ],
//   },
// ];

// export default function PrivacyPolicyPage() {
//   return (
//     <LegalPage
//       eyebrow="Legal"
//       title="Privacy Policy"
//       lastUpdated="8 December 2026"
//       intro={[
//         "Your privacy, and especially the privacy of children, matters to us. This policy explains what information 2212 collects, why we collect it, who we share it with and what choices you have.",
//         "By registering, signing in or using the Services, you agree to the practices described here. If a child uses 2212, we ask that a parent or guardian reads this policy too.",
//       ]}
//       sections={sections}
//     />
//   );
// }

import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | 2212",
  description:
    "How 2212 collects, uses, stores and protects personal information of students, parents and visitors.",
};

// TODO: replace with the registered legal name of the company that owns 2212
const COMPANY = "TITO Engineering Products & Services (a proprietorship of Kaniselvam Paraman)";

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      `This Privacy Policy explains how ${COMPANY} ("2212", "we", "us" or "our"), based at B4, Lumiers Enclave, #5/1092, Giri Nagar Main Road, Ramapuram, Chennai 600089, India, handles personal information when you use the 2212 website (2212.co.in), the 2212 web app, the DD Worksheets and the 2212 mobile app (the "Services"). For the purposes of Indian data protection law, we are the data fiduciary for the information described here.`,
    ],
  },
  {
    heading: "Information we collect",
    paragraphs: ["We collect only what we need to run the Services. Depending on how you use 2212, this includes:"],
    bullets: [
      "Registration form details: full name, email address and mobile number, entered on the website's Register form.",
      "Google sign-in details: when you choose \"Continue with Google\", we receive your name, email address, profile photo (if any) and a unique account ID from Google through Firebase Authentication. We never see your Google password.",
      "Profile details: name, email, date of birth, parent or guardian name, mobile number, class, school, city and country, which you enter when you complete or edit your profile. Some fields may be optional when you first register.",
      "Learning activity: the tests you attempt, your answers, scores, time taken, badges and score history shown on your Activity page.",
      "Voice answers: if you use Voice mode, your spoken answer is captured through your microphone and sent to our speech-recognition provider to be converted into text (see section 4). You can use Keyboard mode instead.",
      "Payment details: the order and payment reference, amount, status, date and the email used for payment. Card, UPI and bank details are entered on Razorpay's secure page and are not stored by us.",
      "Book order details (when book orders are available): your delivery address and contact number.",
      "Messages you send us: anything you share when you email or call us.",
      "Technical and security information: browser type, device information, IP address and the result of our bot-protection (Cloudflare Turnstile) check, used to keep the Services secure and to prevent spam and abuse.",
    ],
  },
  {
    heading: "How we use your information",
    bullets: [
      "To create and manage your account, and to sign you in.",
      "To provide the practice tests, record your scores and show your history.",
      "To activate and manage paid access (for example the DD Web App and free worksheet downloads) and to process payments.",
      "To send you confirmation emails (registration, payments, book orders) and to respond to your questions.",
      "To deliver books you order.",
      "To run competitions such as Ramanujan Day, and to identify qualifiers for scholarships and offers from partners.",
      "To protect the Services against fraud, bots and misuse, and to fix errors and improve the Services.",
      "To comply with legal obligations.",
    ],
    afterBullets: [
      "We do not sell your personal information, and we do not show third-party advertising in the Services.",
    ],
  },
  {
    heading: "Voice recognition",
    paragraphs: [
      "When you answer by voice, your browser asks for permission to use the microphone. The audio of your answer is streamed to Deepgram, our speech-to-text provider, using a short-lived access token issued by our server, so that your answer can be turned into text and checked. Your browser may also use its own built-in speech recognition, which is handled by the browser provider under its own privacy policy.",
      "The microphone is used only while a Voice-mode test is in progress. You can withdraw permission at any time in your browser or device settings, or choose Keyboard mode.",
    ],
  },
  {
    heading: "Children's privacy",
    paragraphs: [
      "2212 is meant for students of all ages, including young children, and the 2212 mobile app is suitable for children below 10 years. We handle the personal information of anyone under 18 with extra care.",
    ],
    bullets: [
      "We ask for a parent or guardian's name and contact number, and we expect a parent or guardian to register a child, or to give consent for a child to use the Services.",
      "We only collect information from children that is needed to provide the learning features, and we do not use children's information for tracking, behavioural monitoring or targeted advertising.",
      "A parent or guardian can contact us at any time to see, correct or delete their child's information, or to withdraw consent.",
      "If you believe a child has given us information without a parent or guardian's consent, please contact us and we will delete it.",
    ],
  },
  {
    heading: "Who we share information with",
    paragraphs: [
      "We share information only with service providers who help us run 2212, and only as needed for their service. They act on our instructions and must protect the information:",
    ],
    bullets: [
      "Google and Firebase: sign-in, and storage of account, profile and learning data.",
      "Razorpay: payment processing.",
      "Deepgram: converting your voice answers into text.",
      "Resend: sending confirmation and notification emails.",
      "Cloudflare: bot protection and security checks on forms.",
      "Our hosting and database providers: running the website and storing registration, payment and order records.",
      "Courier partners: delivering book orders (your name, address and phone number).",
      "Google Maps: shown on our Contact page. When you open that page, Google may collect information such as your IP address under its own privacy policy.",
    ],
    afterBullets: [
      "We may also disclose information if required by law, court order or a government authority, or to protect the rights, safety and security of our users, the public or the Services. If our business is ever merged or transferred, your information may move to the new owner, who must continue to protect it under this policy.",
      "Details of competition winners (for example name, class and school) are shown publicly only with the consent of the winner or the parent or guardian.",
    ],
  },
  {
    heading: "Where your information is stored",
    paragraphs: [
      "Our service providers may store and process information on servers located outside India. By using the Services, you understand that your information may be transferred to and processed in those locations, and we take reasonable steps to ensure it stays protected.",
    ],
  },
  {
    heading: "Cookies and similar technologies",
    paragraphs: [
      "We use only the cookies and browser storage that are needed for the Services to work, for example to keep you signed in, to keep track of your access to paid features and downloads, and to run security checks. We do not use advertising cookies. You can clear or block cookies in your browser settings, but parts of the Services may then stop working.",
    ],
  },
  {
    heading: "How long we keep information",
    bullets: [
      "Account, profile and score history: for as long as your account exists, and for a reasonable period after, so that you can return to it.",
      "Payment and order records: for as long as needed for accounting, tax and legal requirements.",
      "Registration form enquiries and emails: for as long as needed to respond and to keep records of our communication with you.",
    ],
    afterBullets: [
      "When information is no longer needed, we delete it or make it anonymous.",
    ],
  },
  {
    heading: "Your choices and rights",
    paragraphs: ["You (or a parent or guardian, for a child) may ask us to:"],
    bullets: [
      "Tell you what personal information we hold about you and how it is used.",
      "Correct or update inaccurate or incomplete information (you can also edit most profile details yourself on the Profile page).",
      "Delete your personal information, subject to information we must keep by law (such as payment records).",
      "Withdraw your consent for any use that relies on consent.",
      "Raise a grievance about how your information is handled.",
    ],
    afterBullets: [
      "Deleting your account from the Profile page deactivates it, which stops you from signing in but does not remove your data. To have your personal information permanently deleted, email us from your registered email address. We may need to verify your identity first, and we will respond within a reasonable time.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "We use reasonable technical and organisational safeguards to protect personal information, including encrypted connections (HTTPS), access controls, bot protection on forms, and payment handling through a certified payment partner. No system is completely secure, so we cannot guarantee absolute security. Please keep your Google account secure and contact us immediately if you suspect unauthorised use of your 2212 account.",
    ],
  },
  {
    heading: "Third-party links",
    paragraphs: [
      "The Services may link to other websites and social media pages (for example LinkedIn, Instagram and Facebook), as well as to the Google Play Store and the App Store. We are not responsible for the privacy practices of those sites, so please read their policies.",
    ],
  },
  {
    heading: "Changes to this Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. We will change the \"Last updated\" date at the top of this page and, for significant changes, may also notify you on the website or by email. By continuing to use the Services after the changes take effect, you accept the updated policy.",
    ],
  },
  {
    heading: "Grievance and contact",
    paragraphs: [
      "If you have any question, request or complaint about this Privacy Policy or about your personal information, please contact us using the details below. We will acknowledge your message and respond within a reasonable time.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated="8 December 2026"
      intro={[
        "Your privacy, and especially the privacy of children, matters to us. This policy explains what information 2212 collects, why we collect it, who we share it with and what choices you have.",
        "By registering, signing in or using the Services, you agree to the practices described here. If a child uses 2212, we ask that a parent or guardian reads this policy too.",
      ]}
      sections={sections}
    />
  );
}