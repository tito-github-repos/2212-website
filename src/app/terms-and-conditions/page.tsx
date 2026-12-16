// import type { Metadata } from "next";
// import LegalPage, { type LegalSection } from "../components/legal-page";

// export const metadata: Metadata = {
//   title: "Terms & Conditions | 2212",
//   description:
//     "Terms and Conditions for using the 2212 website, web app, worksheets and related services.",
// };

// // TODO: replace with the registered legal name of the company that owns 2212
// const COMPANY = "TITO Engineering Products & Services (a proprietorship of Kaniselvam Paraman)";

// const sections: LegalSection[] = [
//   {
//     heading: "Acceptance of these Terms",
//     paragraphs: [
//       `These Terms & Conditions ("Terms") govern your access to and use of the 2212 website (2212.co.in), the 2212 web app, the 2212 mobile app, the DD Worksheets and all related services (together, the "Services"). The Services are operated by ${COMPANY} ("2212", "we", "us" or "our"), Chennai, India.`,
//       "By registering, signing in, making a payment or otherwise using the Services, you confirm that you have read, understood and agreed to these Terms and our Privacy Policy. If you do not agree, please do not use the Services.",
//     ],
//   },
//   {
//     heading: "About the Services",
//     paragraphs: [
//       "2212 offers Mental Calisthenics: math-based exercises designed to help learners practise focus, memory, speed and accuracy. Depending on what is available at the time, the Services include:",
//     ],
//     bullets: [
//       "The DD Web App: timed and own-pace practice tests on 16 topics (for example Addition, Subtraction, Multiplication, Division, Squares, Cubes, Powers and conversions between fractions, decimals and percentages), with 60 questions per test, voice or keyboard answers, instant scores and score history.",
//       "DD Worksheets: downloadable question and answer worksheets (16 sheets with 60 questions each).",
//       "The DD Mobile App, available on Google Play and the App Store.",
//       "The DD Notebook / workbook, when available for order and delivery.",
//       "Competitions such as Ramanujan Day (annual) and school-level competitions.",
//     ],
//     afterBullets: [
//       "We may add, change, suspend or remove any feature at any time. Features shown as \"Coming soon\" or \"Out of stock\" are not available for purchase.",
//     ],
//   },
//   {
//     heading: "Eligibility and children",
//     paragraphs: [
//       "The Services are designed for students of all ages, including young children (the 2212 mobile app is suitable for children below 10 years).",
//       "If you are under 18 years of age, you may use the Services only with the knowledge, consent and supervision of a parent or legal guardian. A parent or guardian who registers a child, or allows a child to use the Services, accepts these Terms on the child's behalf and is responsible for the child's use of the Services.",
//       "Payments must be made by an adult (or with an adult's permission) using a payment method they are entitled to use.",
//     ],
//   },
//   {
//     heading: "Accounts and sign-in",
//     bullets: [
//       "You sign in using your Google account. You are responsible for keeping your Google account secure and for all activity under your 2212 account.",
//       "You agree to give accurate and current information when you register or complete your profile (such as name, date of birth, parent name, mobile number, class, school, city and country) and to keep it up to date.",
//       "You must not share your account with others, or use another person's account without permission.",
//       "If you delete your account from the profile page, your account is deactivated rather than erased immediately. A deactivated account cannot be used to sign in until it is reactivated by our support team. To ask for permanent deletion of your data, see our Privacy Policy.",
//       "We may suspend or deactivate an account that we reasonably believe is being used in breach of these Terms, for fraud, or in a way that harms other users or the Services.",
//     ],
//   },
//   {
//     heading: "Voice answers and microphone access",
//     paragraphs: [
//       "The practice tests offer a Voice mode in which you speak each answer. To use it, your browser or device will ask for permission to use your microphone. You can choose Keyboard mode instead, and you can withdraw microphone permission at any time in your browser or device settings.",
//       "To convert your speech into text, your spoken answers are processed by a third-party speech-recognition provider (Deepgram), and may also use your browser's built-in speech recognition. Please see our Privacy Policy for details. Recognition may be affected by background noise, accent, device quality and internet connection. We do not guarantee that every spoken answer will be recognised correctly, and scores may be affected by recognition errors.",
//     ],
//   },
//   {
//     heading: "Paid services, pricing and payments",
//     bullets: [
//       "Some Services (for example the DD Web App) are paid. The price, billing period and what is included are shown on the website at the time you purchase. Prices are in Indian Rupees (INR) and may change; a change does not affect a period you have already paid for.",
//       "The DD Web App is sold for a fixed access period (for example one month). Access ends when the period ends, and you must make a new payment to renew. We do not automatically charge you again.",
//       "DD Worksheets may be offered free for a stated period (for example one year) to eligible buyers of the DD Web App or the 2212 book. The free period is counted from the date shown on the website for that offer, and is not extended by later renewals unless we say so.",
//       "Payments are processed securely by our payment partner, Razorpay. We do not see or store your full card, UPI or bank details.",
//       "Access is activated after the payment is confirmed. Web app access is linked to the email address used for payment, so please sign in with the same Google account.",
//       "If a payment is debited but access is not activated, contact us with your payment details and we will look into it.",
//     ],
//     afterBullets: [
//       "Refunds: because digital access and downloadable content are made available immediately after payment, all payments are final and non-refundable, except where a refund is required by applicable law or where we agree otherwise in writing (for example, a duplicate payment or a payment made in error).",
//     ],
//   },
//   {
//     heading: "Book and delivery orders",
//     paragraphs: [
//       "When physical books are available to order, you must give a complete and correct delivery address and contact number. Orders are shipped by courier. We are not responsible for delays or failed deliveries caused by incorrect address details or by the courier, but we will try to help resolve them. Delivery times shown are estimates only.",
//     ],
//   },
//   {
//     heading: "Content and intellectual property",
//     paragraphs: [
//       "All content on the Services, including questions, worksheets, answer sheets, designs, logos (including the 2212 name and logo), text, graphics, software and the DD Web App, belongs to us or our licensors and is protected by copyright and other laws.",
//       "Subject to these Terms, and for as long as you have valid access, we grant you a limited, personal, non-exclusive, non-transferable, revocable licence to use the Services and to download and print the worksheets for your own (or your child's) non-commercial learning.",
//     ],
//     bullets: [
//       "You may not copy, resell, redistribute, publish, share publicly or upload our worksheets, questions or answers to any other website, group, app or storage service.",
//       "You may not use our content to build a competing product, or to train or feed any automated system, without our written permission.",
//       "Schools, tuition centres and institutions that want to use the content for groups or classes must contact us for permission first.",
//     ],
//   },
//   {
//     heading: "Acceptable use",
//     paragraphs: ["You agree not to:"],
//     bullets: [
//       "Use bots, scripts, automated tools, or screen-reading/answer-solving tools to take tests, submit registrations or otherwise interact with the Services.",
//       "Cheat, manipulate scores, timers or results, or use someone else's help in a way that misrepresents your own performance in competitions or scholarship qualification.",
//       "Attempt to hack, probe, disrupt, overload or bypass the security or access controls of the Services (including our bot-protection and payment checks).",
//       "Access or try to access another user's account or data.",
//       "Submit false, misleading or abusive information, or use the contact and registration forms to send spam.",
//       "Use the Services for any unlawful purpose.",
//     ],
//   },
//   {
//     heading: "Scores, badges, competitions and scholarships",
//     bullets: [
//       "Scores, timings, badges and score history shown in the Services are for practice and self-assessment.",
//       "Competitions (including Ramanujan Day) have their own rules, dates, eligibility and judging criteria, which will be shared at the time. Our decisions on results are final.",
//       "Becoming a qualifier or reaching a score target may make you eligible for scholarships or offers from online coaching partners, but this is not guaranteed. Scholarships and offers are provided by the relevant partners and are subject to their own terms.",
//       "We may disqualify a participant who breaks these Terms or the competition rules.",
//     ],
//   },
//   {
//     heading: "No guarantee of results",
//     paragraphs: [
//       "Mental Calisthenics practice is intended to support focus, memory, speed and accuracy, but individual results vary with age, effort, regularity of practice and other factors. We do not promise any particular improvement in marks, exam results, ranks, admissions or scholarships. The Services are an educational aid and not a substitute for school, professional teaching or professional advice.",
//     ],
//   },
//   {
//     heading: "Third-party services and links",
//     paragraphs: [
//       "The Services rely on third-party providers such as Google (sign-in and maps), Firebase (account and learning data), Razorpay (payments), Deepgram (speech recognition), Resend (emails), Cloudflare (security checks), Google Play and the App Store. Your use of those services is also governed by their own terms and policies, and we are not responsible for them. The Services may also contain links to other websites or social media pages that we do not control.",
//     ],
//   },
//   {
//     heading: "Availability and changes to the Services",
//     paragraphs: [
//       "We try to keep the Services available and accurate, but we do not promise that they will be uninterrupted, error-free or free of delays. There may be downtime for maintenance, updates, or reasons beyond our control. Questions or answers may occasionally contain mistakes; if you find one, please tell us and we will review it.",
//     ],
//   },
//   {
//     heading: "Disclaimer of warranties",
//     paragraphs: [
//       "To the fullest extent permitted by law, the Services are provided on an \"as is\" and \"as available\" basis, without warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement.",
//     ],
//   },
//   {
//     heading: "Limitation of liability",
//     paragraphs: [
//       "To the fullest extent permitted by law, we will not be liable for any indirect, incidental, special, consequential or punitive loss or damage, or for any loss of data, profits or opportunity, arising out of or in connection with your use of (or inability to use) the Services.",
//       "Our total liability to you for any claim relating to the Services will not exceed the amount you paid us for the Services in the three (3) months before the event giving rise to the claim. Nothing in these Terms limits any liability that cannot be limited under applicable law.",
//     ],
//   },
//   {
//     heading: "Indemnity",
//     paragraphs: [
//       "You agree to compensate us for any loss, claim or expense (including reasonable legal fees) that arises from your breach of these Terms, your misuse of the Services, or your violation of any law or third-party right.",
//     ],
//   },
//   {
//     heading: "Suspension and termination",
//     paragraphs: [
//       "You may stop using the Services at any time. We may suspend or end your access, with or without notice, if you breach these Terms or if we are required to do so by law. When access ends, your right to use the Services and any paid-for access that remains will end, subject to applicable law. Sections that by their nature should continue (including intellectual property, disclaimers, limitation of liability and governing law) will continue to apply.",
//     ],
//   },
//   {
//     heading: "Changes to these Terms",
//     paragraphs: [
//       "We may update these Terms from time to time. When we do, we will change the \"Last updated\" date at the top of this page and, for significant changes, may also notify you on the website or by email. By continuing to use the Services after the changes take effect, you accept the updated Terms.",
//     ],
//   },
//   {
//     heading: "Governing law and jurisdiction",
//     paragraphs: [
//       "These Terms are governed by the laws of India. Subject to applicable law, the courts at Chennai, Tamil Nadu, will have exclusive jurisdiction over any dispute arising out of or relating to these Terms or the Services. We encourage you to contact us first so we can try to resolve any concern informally.",
//     ],
//   },
//   {
//     heading: "Grievances and contact",
//     paragraphs: [
//       "If you have a question, complaint or feedback about these Terms or the Services, please contact us using the details below. We will acknowledge and respond within a reasonable time.",
//     ],
//   },
// ];

// export default function TermsAndConditionsPage() {
//   return (
//     <LegalPage
//       eyebrow="Legal"
//       title="Terms & Conditions"
//       lastUpdated="8 December 2026"
//       intro={[
//         "Welcome to 2212. Please read these Terms & Conditions carefully before using our website, web app, worksheets or mobile app. They explain the rules for using 2212, what you can expect from us, and what we expect from you.",
//         "If a child uses 2212, we ask that a parent or guardian reads these Terms together with the child.",
//       ]}
//       sections={sections}
//     />
//   );
// }

import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions | 2212",
  description:
    "Terms and Conditions for using the 2212 website, web app, worksheets and related services, including refunds, cancellation and shipping.",
};

const COMPANY = "TITO Engineering Products & Services (a proprietorship of Kaniselvam Paraman)";

const sections: LegalSection[] = [
  {
    heading: "Acceptance of these Terms",
    paragraphs: [
      `These Terms & Conditions ("Terms") govern your access to and use of the 2212 website (2212.co.in), the 2212 web app, the 2212 mobile app, the DD Worksheets and all related services (together, the "Services"). The Services are operated by ${COMPANY} ("2212", "we", "us" or "our"), Chennai, India.`,
      "By registering, signing in, making a payment or otherwise using the Services, you confirm that you have read, understood and agreed to these Terms and our Privacy Policy. If you do not agree, please do not use the Services.",
    ],
  },
  {
    heading: "About the Services",
    paragraphs: [
      "2212 offers Mental Calisthenics: math-based exercises designed to help learners practise focus, memory, speed and accuracy. Depending on what is available at the time, the Services include:",
    ],
    bullets: [
      "The DD Web App: timed and own-pace practice tests on 16 topics (for example Addition, Subtraction, Multiplication, Division, Squares, Cubes, Powers and conversions between fractions, decimals and percentages), with 60 questions per test, voice or keyboard answers, instant scores and score history.",
      "DD Worksheets: downloadable question and answer worksheets (16 sheets with 60 questions each).",
      "The DD Mobile App, available on Google Play and the App Store.",
      "The DD Notebook / workbook, when available for order and delivery.",
      "Competitions such as Ramanujan Day (annual) and school-level competitions.",
    ],
    afterBullets: [
      "We may add, change, suspend or remove any feature at any time. Features shown as \"Coming soon\" or \"Out of stock\" are not available for purchase.",
    ],
  },
  {
    heading: "Eligibility and children",
    paragraphs: [
      "The Services are designed for students of all ages, including young children (the 2212 mobile app is suitable for children below 10 years).",
      "If you are under 18 years of age, you may use the Services only with the knowledge, consent and supervision of a parent or legal guardian. A parent or guardian who registers a child, or allows a child to use the Services, accepts these Terms on the child's behalf and is responsible for the child's use of the Services.",
      "Payments must be made by an adult (or with an adult's permission) using a payment method they are entitled to use.",
    ],
  },
  {
    heading: "Accounts and sign-in",
    bullets: [
      "You sign in using your Google account. You are responsible for keeping your Google account secure and for all activity under your 2212 account.",
      "You agree to give accurate and current information when you register or complete your profile (such as name, date of birth, parent name, mobile number, class, school, city and country) and to keep it up to date.",
      "You must not share your account with others, or use another person's account without permission.",
      "If you delete your account from the profile page, your account is deactivated rather than erased immediately. A deactivated account cannot be used to sign in until it is reactivated by our support team. To ask for permanent deletion of your data, see our Privacy Policy.",
      "We may suspend or deactivate an account that we reasonably believe is being used in breach of these Terms, for fraud, or in a way that harms other users or the Services.",
    ],
  },
  {
    heading: "Voice answers and microphone access",
    paragraphs: [
      "The practice tests offer a Voice mode in which you speak each answer. To use it, your browser or device will ask for permission to use your microphone. You can choose Keyboard mode instead, and you can withdraw microphone permission at any time in your browser or device settings.",
      "To convert your speech into text, your spoken answers are processed by a third-party speech-recognition provider (Deepgram), and may also use your browser's built-in speech recognition. Please see our Privacy Policy for details. Recognition may be affected by background noise, accent, device quality and internet connection. We do not guarantee that every spoken answer will be recognised correctly, and scores may be affected by recognition errors.",
    ],
  },
  {
    heading: "Paid services, pricing and payments",
    bullets: [
      "Some Services (for example the DD Web App) are paid. The price, billing period and what is included are shown on the website at the time you purchase. Prices are in Indian Rupees (INR) and may change; a change does not affect a period you have already paid for.",
      "The DD Web App is sold for a fixed access period (for example one month). Access ends when the period ends, and you must make a new payment to renew. We do not automatically charge you again.",
      "DD Worksheets may be offered free for a stated period (for example one year) to eligible buyers of the DD Web App or the 2212 book. The free period is counted from the date shown on the website for that offer, and is not extended by later renewals unless we say so.",
      "Payments are processed securely by our payment partner, Razorpay. We do not see or store your full card, UPI or bank details.",
      "Access is activated after the payment is confirmed. Web app access is linked to the email address used for payment, so please sign in with the same Google account.",
    ],
    afterBullets: [
      "Refunds, cancellation and what to do if a payment is debited but access is not activated are explained in the next section.",
    ],
  },
  {
    heading: "Refunds and cancellation",
    paragraphs: [
      "No refunds: all payments made to 2212 are final and non-refundable. This applies to the DD Web App, DD Worksheets and any other paid digital product or service, because access is made available to you immediately after your payment is confirmed. We do not offer refunds for change of mind, lack of use, a child not being able to complete the tests, or dissatisfaction with scores or results.",
      "Cancellation: the DD Web App is sold for a fixed access period and is not renewed automatically, so there is nothing to cancel. Stopping use during an access period does not entitle you to money back for the remaining days.",
      "We will refund a payment only in these cases:",
    ],
    bullets: [
      "Duplicate payment: you were charged more than once for the same purchase.",
      "Payment made in error: you were charged an amount different from the price shown, or a payment was taken but we could not activate the service and cannot fix it.",
      "Where a refund is required by applicable law.",
    ],
    afterBullets: [
      "To ask for a refund in any of these cases, email us at 2212users@gmail.com with your name, the email address used for the payment, the date and amount, and your Razorpay payment ID. We will review your request and reply within a reasonable time. Approved refunds are made to the original payment method, and the time taken to appear in your account depends on your bank or payment provider.",
      "Payment debited but no access: if your payment was debited but you cannot get access, contact us with your payment details. We will activate your access, or refund you if we cannot. If a payment fails or is not completed, the amount is normally returned to your account automatically by your bank or payment provider.",
      "Competitions, workshops and school programmes: where a fee is charged, the terms shown when you register for that event apply. If no refund policy is shown there, the \"No refunds\" rule above applies.",
    ],
  },
  {
    heading: "Shipping and delivery",
    paragraphs: [
      "Digital products: the DD Web App and DD Worksheets are delivered online. Access is activated after payment and is valid for the period stated at the time of purchase. Nothing is shipped, and no delivery charges apply.",
      "Physical books: the DD Notebook / workbook can be ordered only when it is shown as available on the website. When it shows as \"Out of Stock\", it cannot be ordered.",
    ],
    bullets: [
      "Delivery is by courier to the address you enter when you place the order. Please give a complete and correct address and a working phone number.",
      "The estimated delivery time is shown with the order. It is only an estimate and may be affected by the courier, weather or other events beyond our control.",
      "We ship within India. If we cannot deliver to your address or area, we will tell you.",
      "Orders cannot be cancelled once placed and are not refundable, except in the cases listed in the \"Refunds and cancellation\" section.",
      // "Damaged, wrong or missing book: please email us promptly, preferably within 7 days of the delivery date (or the expected delivery date), with your order details and, for damage, a clear photo of the book and the package. After we confirm the problem, we will send a replacement, or refund the amount you paid for the book if we cannot.",
    ],
    afterBullets: [
      "We are not responsible for a failed delivery caused by an incorrect or incomplete address or phone number given by you, or by a refusal to accept the delivery.",
    ],
  },
  {
    heading: "Content and intellectual property",
    paragraphs: [
      "All content on the Services, including questions, worksheets, answer sheets, designs, logos (including the 2212 name and logo), text, graphics, software and the DD Web App, belongs to us or our licensors and is protected by copyright and other laws.",
      "Subject to these Terms, and for as long as you have valid access, we grant you a limited, personal, non-exclusive, non-transferable, revocable licence to use the Services and to download and print the worksheets for your own (or your child's) non-commercial learning.",
    ],
    bullets: [
      "You may not copy, resell, redistribute, publish, share publicly or upload our worksheets, questions or answers to any other website, group, app or storage service.",
      "You may not use our content to build a competing product, or to train or feed any automated system, without our written permission.",
      "Schools, tuition centres and institutions that want to use the content for groups or classes must contact us for permission first.",
    ],
  },
  {
    heading: "Acceptable use",
    paragraphs: ["You agree not to:"],
    bullets: [
      "Use bots, scripts, automated tools, or screen-reading/answer-solving tools to take tests, submit registrations or otherwise interact with the Services.",
      "Cheat, manipulate scores, timers or results, or use someone else's help in a way that misrepresents your own performance in competitions or scholarship qualification.",
      "Attempt to hack, probe, disrupt, overload or bypass the security or access controls of the Services (including our bot-protection and payment checks).",
      "Access or try to access another user's account or data.",
      "Submit false, misleading or abusive information, or use the contact and registration forms to send spam.",
      "Use the Services for any unlawful purpose.",
    ],
  },
  {
    heading: "Scores, badges, competitions and scholarships",
    bullets: [
      "Scores, timings, badges and score history shown in the Services are for practice and self-assessment.",
      "Competitions (including Ramanujan Day) have their own rules, dates, eligibility and judging criteria, which will be shared at the time. Our decisions on results are final.",
      "Becoming a qualifier or reaching a score target may make you eligible for scholarships or offers from online coaching partners, but this is not guaranteed. Scholarships and offers are provided by the relevant partners and are subject to their own terms.",
      "We may disqualify a participant who breaks these Terms or the competition rules.",
    ],
  },
  {
    heading: "No guarantee of results",
    paragraphs: [
      "Mental Calisthenics practice is intended to support focus, memory, speed and accuracy, but individual results vary with age, effort, regularity of practice and other factors. We do not promise any particular improvement in marks, exam results, ranks, admissions or scholarships. The Services are an educational aid and not a substitute for school, professional teaching or professional advice.",
    ],
  },
  {
    heading: "Third-party services and links",
    paragraphs: [
      "The Services rely on third-party providers such as Google (sign-in and maps), Firebase (account and learning data), Razorpay (payments), Deepgram (speech recognition), Resend (emails), Cloudflare (security checks), Google Play and the App Store. Your use of those services is also governed by their own terms and policies, and we are not responsible for them. The Services may also contain links to other websites or social media pages that we do not control.",
    ],
  },
  {
    heading: "Availability and changes to the Services",
    paragraphs: [
      "We try to keep the Services available and accurate, but we do not promise that they will be uninterrupted, error-free or free of delays. There may be downtime for maintenance, updates, or reasons beyond our control. Questions or answers may occasionally contain mistakes; if you find one, please tell us and we will review it.",
    ],
  },
  {
    heading: "Disclaimer of warranties",
    paragraphs: [
      "To the fullest extent permitted by law, the Services are provided on an \"as is\" and \"as available\" basis, without warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "To the fullest extent permitted by law, we will not be liable for any indirect, incidental, special, consequential or punitive loss or damage, or for any loss of data, profits or opportunity, arising out of or in connection with your use of (or inability to use) the Services.",
      "Our total liability to you for any claim relating to the Services will not exceed the amount you paid us for the Services in the three (3) months before the event giving rise to the claim. Nothing in these Terms limits any liability that cannot be limited under applicable law.",
    ],
  },
  {
    heading: "Indemnity",
    paragraphs: [
      "You agree to compensate us for any loss, claim or expense (including reasonable legal fees) that arises from your breach of these Terms, your misuse of the Services, or your violation of any law or third-party right.",
    ],
  },
  {
    heading: "Suspension and termination",
    paragraphs: [
      "You may stop using the Services at any time. We may suspend or end your access, with or without notice, if you breach these Terms or if we are required to do so by law. When access ends, your right to use the Services and any paid-for access that remains will end, subject to applicable law. Sections that by their nature should continue (including intellectual property, disclaimers, limitation of liability and governing law) will continue to apply.",
    ],
  },
  {
    heading: "Changes to these Terms",
    paragraphs: [
      "We may update these Terms from time to time. When we do, we will change the \"Last updated\" date at the top of this page and, for significant changes, may also notify you on the website or by email. By continuing to use the Services after the changes take effect, you accept the updated Terms.",
    ],
  },
  {
    heading: "Governing law and jurisdiction",
    paragraphs: [
      "These Terms are governed by the laws of India. Subject to applicable law, the courts at Chennai, Tamil Nadu, will have exclusive jurisdiction over any dispute arising out of or relating to these Terms or the Services. We encourage you to contact us first so we can try to resolve any concern informally.",
    ],
  },
  {
    heading: "Grievances and contact",
    paragraphs: [
      "If you have a question, complaint or feedback about these Terms or the Services, please contact us using the details below. We will acknowledge and respond within a reasonable time.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      lastUpdated="8 December 2026"
      intro={[
        "Welcome to 2212. Please read these Terms & Conditions carefully before using our website, web app, worksheets or mobile app. They explain the rules for using 2212, what you can expect from us, and what we expect from you.",
        "If a child uses 2212, we ask that a parent or guardian reads these Terms together with the child.",
      ]}
      sections={sections}
    />
  );
}