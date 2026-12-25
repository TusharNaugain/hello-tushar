// Legal text for /privacy and /terms, taken word for word from the Auradeck Privacy Policy and
// Terms and Conditions drafts (Word documents). Edit the wording in the documents, not by hand here.
export type Seg = [text: string, bold: boolean];
export type LegalBlock =
  | { k: "p"; segs: Seg[] }
  | { k: "h"; segs: Seg[] }
  | { k: "ul"; items: Seg[][] }
  | { k: "table"; rows: string[][] };
export type LegalSection = { heading: string | null; blocks: LegalBlock[] };
export type LegalDoc = { meta: { title: string; org: string; tagline: string }; sections: LegalSection[] };

export const LEGAL: { privacy: LegalDoc; terms: LegalDoc } = {
 "privacy": {
  "meta": {
   "title": "Privacy Policy",
   "org": "Auradeck",
   "tagline": "Practice management platform for therapists in India"
  },
  "sections": [
   {
    "heading": "1. Who we are",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "Auradeck is a practice management platform for mental health professionals in India, operated by Auradeck (“Auradeck”, “we”, “our”, “us”). This Privacy Policy explains what personal data we collect, why we collect it, how we protect it, and your rights under the Digital Personal Data Protection Act, 2023 (“DPDP Act”).",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "This policy applies to the Auradeck website (including getauradeck.com and app.getauradeck.com), the Auradeck dashboard, and all related services. It should be read together with our Terms and Conditions.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "2. Data we collect",
    "blocks": [
     {
      "k": "h",
      "segs": [
       [
        "2.1 Therapist account data",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "When you create an account or use the Service we may collect: name, email address, phone number, professional licence or registration details (if provided), practice details (specialty, mode of practice, fee, languages), and, if you use Google Sign-In or connect Google Calendar, the Google data described in Section 7.",
        false
       ]
      ]
     },
     {
      "k": "h",
      "segs": [
       [
        "2.2 Client data you enter",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "This data relates to your clients and may include sensitive or confidential information. You are responsible for determining the purposes and means of processing this client data and for providing the required notices and obtaining any consent or other authorisation required by applicable law. Where Auradeck processes this data solely on your behalf and on your documented instructions, Auradeck acts as your service provider / Data Processor to the extent that role applies under applicable law. Auradeck may act independently as a Data Fiduciary for limited processing it undertakes for its own purposes, such as account security, fraud prevention and legal compliance.",
        false
       ]
      ]
     },
     {
      "k": "h",
      "segs": [
       [
        "2.3 Usage and technical data",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "We collect technical and security information such as IP address, request path, timestamp, device/browser information and error logs may be retained for 30 days. When you use the signed-in therapist app, we also collect pseudonymous product usage data, as described in Section 6, and use cookies and similar technologies as described in Section 10.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Information you submit is generally collected directly from you. If you enable an optional integration, we may also receive information from that provider as described in Section 7. Please do not enter information that is not reasonably necessary for your professional use of the Service.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "3. How we use your data",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "We use personal data for the following purposes:",
        false
       ]
      ]
     },
     {
      "k": "ul",
      "items": [
       [
        [
         "To provide, maintain and improve the Auradeck Service and its features",
         false
        ]
       ],
       [
        [
         "To understand how therapists use Auradeck, through pseudonymous product usage analytics, so we can fix problems and improve the product (see Section 6)",
         false
        ]
       ],
       [
        [
         "To send transactional emails on your behalf (session reminders, worksheets, invoices) to your clients via our email processor",
         false
        ]
       ],
       [
        [
         "To detect and prevent fraud, abuse and security incidents",
         false
        ]
       ],
       [
        [
         "To comply with applicable law and respond to lawful requests",
         false
        ]
       ],
       [
        [
         "To provide customer support, administer accounts, communicate service notices and maintain the security, integrity and reliability of the Service",
         false
        ]
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "We do not sell your data or your clients’ data. We do not use client health data for advertising or for training general-purpose AI models. Client data and clinical content are never sent to our analytics provider.",
        true
       ]
      ]
     }
    ]
   },
   {
    "heading": "4. Data storage and security",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "Application data, including client data and clinical notes, is stored in a Supabase database hosted in Mumbai, India AWS ap-south-1. The Auradeck app is hosted on Vercel. Clinical notes are encrypted at rest using AES-256-GCM under keys managed so that access remains under your control as far as practicable. All data is transmitted over HTTPS (TLS 1.2 or higher).",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "We maintain automated database backups with a minimum 7-day retention period. Deleted client records are soft-deleted and permanently purged after 30 days, subject to any longer retention required by law. Copies of deleted data may remain in encrypted backups until those backups expire in the normal backup cycle.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "We implement reasonable technical and organisational measures consistent with the DPDP Act and the Information Technology Act, 2000 to protect personal data against unauthorised access, loss, destruction or alteration.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "5. Third-party processors",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "We use the following processors to operate the Service. Each processes data only for the stated purpose and under contractual safeguards:",
        false
       ]
      ]
     },
     {
      "k": "table",
      "rows": [
       [
        "Processor",
        "Purpose",
        "Data shared"
       ],
       [
        "Supabase",
        "Database hosting",
        "All application data"
       ],
       [
        "Vercel",
        "Application hosting",
        "All application data in transit; request logs (IP address, request path, timestamp)"
       ],
       [
        "Resend",
        "Transactional email",
        "Client email address, email body"
       ],
       [
        "Google Calendar",
        "Calendar sync (opt-in)",
        "Session time, client name/email (as invitee)"
       ],
       [
        "Sentry",
        "Error monitoring",
        "Anonymised stack traces (no PII)"
       ],
       [
        "Mixpanel",
        "Product usage analytics",
        "Pseudonymous therapist ID, in-app usage events, general page names, browser and device information. No client data or clinical content."
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "We do not sell personal data. Sub-processors are engaged only under contracts that require appropriate security and confidentiality safeguards. Some processors store or process data outside India (for example, Sentry, Resend and Mixpanel in the United States or Europe). We transfer personal data outside India only as permitted under the DPDP Act.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "6. Product usage analytics",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "We use Mixpanel to understand how therapists use Auradeck, so we can find problems and improve the product. This section is about you as an Auradeck account holder. It does not involve your clients' data.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "What we collect. ",
        true
       ],
       [
        "When you use the signed-in therapist app, we record actions such as the pages you visit, creating a client record, session or note, and signing a note. We record that an action happened, not what it contained. Each action is linked to a pseudonymous ID derived from your account, along with browser and device information (such as browser type, operating system, screen size and language).",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "The pseudonymous ID. ",
        true
       ],
       [
        "The ID does not contain your name or email address, and our analytics provider cannot use it to identify you. Because Auradeck can link it back to your account, we treat this data as personal data under the DPDP Act and protect it accordingly.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "What we do not send. ",
        true
       ],
       [
        "We do not send our analytics provider your name, email address or phone number; your clients' names, contact details or record identifiers; or clinical notes, session transcripts, intake or screening responses, form answers or any other content you enter. Page names are sent in general form (for example, “Client profile”), without client names or identifiers. We do not use session recording or automatic capture of on-screen text, and we configure Mixpanel not to use your IP address to determine your location.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Where this does not apply. ",
        true
       ],
       [
        "Analytics run only in the signed-in therapist app. They do not run on pages your clients use, including intake, consent, booking, payment and worksheet pages.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "How Mixpanel uses it. ",
        true
       ],
       [
        "Mixpanel processes this data on our behalf, under its data processing terms, only to provide analytics to us. We do not use analytics data for advertising and we do not sell it. We do not use Mixpanel to send you marketing messages.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Where it is stored. ",
        true
       ],
       [
        "Mixpanel stores this data in the United States.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "How long we keep it. ",
        true
       ],
       [
        "We keep analytics data for 24 months from collection, after which it is deleted. If you delete your Auradeck account, we will ask Mixpanel to delete the analytics data linked to your pseudonymous ID within 30 days.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Your choices. ",
        true
       ],
       [
        "You can turn off usage analytics at any time in Settings. When you do, we stop sending analytics from your account, and Auradeck continues to work normally. You can also ask about, or object to, this use of your data by emailing privacy@getauradeck.com.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "7. Google user data",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "Auradeck uses Google APIs only for the optional features below. You choose whether to use them.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Google Sign-In ",
        true
       ],
       [
        "(scopes: openid, email, profile). We receive your name, email address and profile picture, and use them only to create your account and sign you in.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Google Calendar ",
        true
       ],
       [
        "(scope: calendar.events). When you connect Google Calendar from Settings, Auradeck:",
        false
       ]
      ]
     },
     {
      "k": "ul",
      "items": [
       [
        [
         "creates an event with a Google Meet link in your primary calendar when you schedule a session, titled with the client’s name and inviting the client’s email address if you have entered one;",
         false
        ]
       ],
       [
        [
         "reads the start time, end time and title of other events in your primary calendar for the days you are viewing, so your Auradeck calendar can show when you are busy. These events are shown to you and are not stored by Auradeck beyond the temporary display.",
         false
        ]
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Storage. ",
        true
       ],
       [
        "We store the OAuth access and refresh tokens, encrypted, so the calendar connection keeps working. Selecting “Disconnect” in Settings deletes the stored tokens immediately. You can also revoke access at any time from your Google Account at myaccount.google.com/permissions.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Sharing and Limited Use. ",
        true
       ],
       [
        "We do not sell Google user data, share it with third parties for advertising, use it for advertising, or use it to develop or train AI or machine-learning models. Google Calendar data is never sent to any AI service. Auradeck staff do not read your Google data unless you ask us to for support, it is needed for security, or the law requires it.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Auradeck’s use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "8. Your rights under the DPDP Act, 2023",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "The DPDP Act, 2023 and the Digital Personal Data Protection Rules, 2025 have a phased commencement. As at the date of this policy, the provisions establishing the Board and certain institutional provisions are in force; most substantive obligations concerning notices, consent, individual rights and related compliance are scheduled to commence on 13 May 2027, unless the Government changes the notified timeline. The rights below describe the rights that will apply when the relevant provisions come into force, together with privacy choices and service features currently available to you:",
        false
       ]
      ]
     },
     {
      "k": "ul",
      "items": [
       [
        [
         "Access ",
         true
        ],
        [
         "– request a copy of the personal data we hold about you",
         false
        ]
       ],
       [
        [
         "Correction ",
         true
        ],
        [
         "– correct inaccurate or incomplete data",
         false
        ]
       ],
       [
        [
         "Erasure ",
         true
        ],
        [
         "– request deletion of your account and associated personal data",
         false
        ]
       ],
       [
        [
         "Withdraw consent / opt out ",
         true
        ],
        [
         "– turn off product usage analytics at any time (see Section 6), or withdraw consent to any other processing that relies on your consent",
         false
        ]
       ],
       [
        [
         "Grievance redressal ",
         true
        ],
        [
         "– raise a complaint with our Data Protection contact",
         false
        ]
       ],
       [
        [
         "Nomination",
         true
        ],
        [
         " – nominate another individual to exercise your rights in the event of your death or incapacity, when the relevant DPDP Act provision comes into force and in accordance with applicable Rules.",
         false
        ]
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "To make a request or raise a concern, email privacy@getauradeck.com. We may need to verify your identity and clarify the request before acting. We will respond in accordance with the timelines and procedures under the laws and Rules in force at the time of the request. Until the relevant DPDP Act provisions commence, requests will be handled under the laws then applicable. You may approach the appropriate authority where permitted by applicable law.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "9. Therapist responsibility (Data Fiduciary)",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "You are responsible for obtaining appropriate consent from your clients before entering their personal or health data into Auradeck. You are the Data Fiduciary for your clients’ data; Auradeck acts as a Data Processor on your behalf. For your own account data and the usage analytics described in Section 6, Auradeck is the Data Fiduciary. We encourage you to maintain your own privacy notice for clients and to comply with the Mental Healthcare Act, 2017 and all other applicable professional and legal obligations. Where you process data of children (persons under 18), you must obtain verifiable parental or guardian consent as required by the DPDP Act.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "You are responsible for determining the purposes and means of processing this client data and for providing the required notices and obtaining any consent or other authorisation required by applicable law. Where Auradeck processes this data solely on your behalf and on your documented instructions, Auradeck acts as your service provider / Data Processor to the extent that role applies under applicable law. Auradeck may act independently as a Data Fiduciary for limited processing it undertakes for its own purposes, such as account security, fraud prevention and legal compliance.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "10. Cookies",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "Auradeck uses a session cookie (auradeck_token) to keep you signed in. This cookie is strictly necessary for the Service to work. In the signed-in therapist app, Mixpanel uses cookies or similar browser storage (such as local storage) to recognise your device and record usage, as described in Section 6. If you turn off usage analytics, we stop using them to record your usage. Analytics cookies are not used on pages your clients use. We do not use advertising cookies.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "11. Data retention",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "We retain therapist account data and client data for as long as your account remains active or as needed to provide the Service. After you request deletion of your account, we will delete or anonymise personal data within a reasonable period, subject to any legal retention requirements (for example, tax or professional record-keeping obligations that may apply to you as the Fiduciary). Soft-deleted client records are permanently purged after 30 days. Server logs are kept for 30 days, and product usage analytics data for the period stated in Section 6.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "12. Changes to this policy",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "We will notify you by email at least 14 days before any material changes to this policy take effect, or such longer period as applicable law requires. Continued use of Auradeck after that date constitutes acceptance of the revised policy.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "13. Contact and Grievance Redressal",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "For any privacy-related questions, to exercise your rights, or to raise a grievance:",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Data Protection / Privacy contact: ",
        true
       ],
       [
        "privacy@getauradeck.com",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "General enquiries: ",
        true
       ],
       [
        "hello@getauradeck.com",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Auradeck",
        true
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "India",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "We will acknowledge privacy grievances within a reasonable time and endeavour to resolve them in accordance with the DPDP Act. You also have the right to approach the Data Protection Board of India.",
        false
       ]
      ]
     }
    ]
   }
  ]
 },
 "terms": {
  "meta": {
   "title": "Terms and Conditions",
   "org": "Auradeck",
   "tagline": "Practice management platform for therapists in India"
  },
  "sections": [
   {
    "heading": "1. Introduction and Acceptance",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "These Terms and Conditions (“Terms”) govern your access to and use of the Auradeck website (including getauradeck.com and app.getauradeck.com), the Auradeck dashboard, and all related services, features, and content (collectively, the “Service”). The Service is operated by Auradeck (“Auradeck”, “we”, “us”, or “our”).",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "These Terms, together with our Privacy Policy (available at www.getauradeck.com/privacy), constitute a legally binding agreement between you and Auradeck. By accessing or using the Service, creating an account, or clicking “I agree” (or similar), you accept and agree to be bound by these Terms. This acceptance constitutes an electronic record under the Information Technology Act, 2000 and does not require a physical or digital signature.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "If you do not agree to these Terms, you must not access or use the Service. These Terms apply to both the public-facing website and the authenticated dashboard used by therapists and other authorised users.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "2. Description of the Service",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "Auradeck is a practice-management platform designed for psychologists, counsellors, psychotherapists and other mental-health professionals practising in India. The Service enables you to:",
        false
       ]
      ]
     },
     {
      "k": "ul",
      "items": [
       [
        [
         "Maintain client profiles, session history and encrypted clinical notes",
         false
        ]
       ],
       [
        [
         "Schedule sessions, maintain a calendar, and (optionally) synchronise with Google Calendar",
         false
        ]
       ],
       [
        [
         "Send intake forms, worksheets and screening tools (including PHQ-9 and GAD-7)",
         false
        ]
       ],
       [
        [
         "Generate GST-compliant invoices and track payments (including UPI)",
         false
        ]
       ],
       [
        [
         "Manage referrals with client consent in accordance with applicable data-protection law",
         false
        ]
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "During the early-access period the Service is offered free of charge and no payment card is required. Features may change, be added or removed as we develop the platform. Auradeck is a practice-management tool only and does not itself provide clinical, medical, psychological or legal advice.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "3. Eligibility and User Accounts",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "You must be at least 18 years old and a qualified mental-health professional (or an authorised staff member of such a professional) to create an account and use the dashboard. By registering you represent and warrant that:",
        false
       ]
      ]
     },
     {
      "k": "ul",
      "items": [
       [
        [
         "All information you provide is accurate, current and complete",
         false
        ]
       ],
       [
        [
         "You will keep your login credentials confidential and notify us promptly of any unauthorised use of your account",
         false
        ]
       ],
       [
        [
         "You are responsible for all activity that occurs under your account",
         false
        ]
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "You may sign in with Google (optional). When you do so, we receive your name, email address and profile picture solely to create and identify your Auradeck account, in accordance with our Privacy Policy and the Google API Services User Data Policy (including the Limited Use requirements).",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "If you permit employees, associates or other staff to access your account, you are responsible for ensuring that each person is authorised, uses an individual login where the Service supports it, and complies with these Terms and applicable confidentiality obligations. You must promptly remove access for anyone who no longer needs it. You must notify us promptly if you suspect that your account or credentials have been compromised.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "4. Your Responsibilities as a Therapist / Data Fiduciary",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "You acknowledge and agree that:",
        false
       ]
      ]
     },
     {
      "k": "ul",
      "items": [
       [
        [
         "You are the Data Fiduciary under the Digital Personal Data Protection Act, 2023 (“DPDP Act”) for all personal data and health-related information of your clients that you enter into or process through the Service. In respect of that client data, Auradeck acts solely as a Data Processor on your documented instructions.",
         false
        ]
       ],
       [
        [
         "You are solely responsible for obtaining all necessary consents from your clients (including verifiable parental or guardian consent where the client is a child under 18) before entering their personal or health data into Auradeck, and for complying with the DPDP Act, the Mental Healthcare Act, 2017, the Information Technology Act, 2000, applicable professional ethical codes, and all other laws that govern your practice.",
         false
        ]
       ],
       [
        [
         "You will maintain your own privacy notice for clients and ensure that your use of the Service is consistent with that notice and with professional standards of confidentiality under the Mental Healthcare Act, 2017.",
         false
        ]
       ],
       [
        [
         "Clinical notes and other sensitive information remain under your control. You decide what data to enter, what to share with clients via links, and when to finalise or delete records.",
         false
        ]
       ],
       [
        [
         "You will not use the Service to store or process data in any manner that violates applicable law or the rights of any third party.",
         false
        ]
       ]
      ]
     }
    ]
   },
   {
    "heading": "5. Data Processing under the DPDP Act",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "When we process personal data of your clients on your behalf, we do so only for the purpose of providing the Service and in accordance with your documented instructions, subject to applicable law and a separate Data Processing Agreement where executed. The DPDP Act, 2023 and the Digital Personal Data Protection Rules, 2025 have a phased commencement, many obligations are scheduled to commence on 13 May 2027 unless the Government changes the notified timeline. The parties intend these provisions to operate consistently with applicable law as it comes into force. In particular:",
        false
       ]
      ]
     },
     {
      "k": "ul",
      "items": [
       [
        [
         "We process such data solely for the purpose of providing the Service to you and only on your documented instructions.",
         false
        ]
       ],
       [
        [
         "We may engage the third-party processors listed in our Privacy Policy to help provide the Service, under written terms that require appropriate security and confidentiality safeguards. We remain responsible for their processing of client data on your behalf.",
         false
        ]
       ],
       [
        [
         "We implement reasonable technical and organisational security safeguards (including encryption of clinical notes at rest with AES-256-GCM, transmission over TLS, and hosting of the database in [Mumbai, India] on Supabase) as described in our Privacy Policy.",
         false
        ]
       ],
       [
        [
         "We will notify you without undue delay upon becoming aware of a personal data breach affecting data we process on your behalf, so that you can fulfil your own notification obligations under the DPDP Act.",
         false
        ]
       ],
       [
        [
         "We will assist you, to a reasonable extent, in responding to Data Principal rights requests (access, correction, erasure) that relate to data we process for you.",
         false
        ]
       ],
       [
        [
         "On termination of your account, or upon your written request, we will delete or return the personal data we process on your behalf (subject to any legal retention requirements) and will, on request, provide written confirmation of deletion.",
         false
        ]
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "You remain responsible as Data Fiduciary for the lawfulness of the processing instructions you give us and for obtaining all required consents. Full details of the data we collect, the processors we use, and your rights appear in our Privacy Policy.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Usage data. ",
        true
       ],
       [
        "Separately from client data, we collect pseudonymous data about how you use the Service (for example, which features and pages you use) to operate, secure and improve the Service, using the analytics providers described in our Privacy Policy. This usage data does not include your clients' personal data or clinical content. Auradeck is the Data Fiduciary for this data, and you can turn analytics off as described in the Privacy Policy.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "You must ensure that your instructions and use of the Service are lawful and do not require Auradeck to violate applicable law. We may decline or suspend an instruction that we reasonably believe is unlawful, technically unsafe or outside the Service’s documented functionality, and will notify you where legally and reasonably practicable.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "6. Acceptable Use",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "You agree not to:",
        false
       ]
      ]
     },
     {
      "k": "ul",
      "items": [
       [
        [
         "Use the Service for any unlawful purpose or in violation of any applicable law or regulation",
         false
        ]
       ],
       [
        [
         "Attempt to gain unauthorised access to any part of the Service, other users’ accounts, or our systems",
         false
        ]
       ],
       [
        [
         "Interfere with or disrupt the integrity or performance of the Service",
         false
        ]
       ],
       [
        [
         "Reverse-engineer, decompile, or otherwise attempt to extract the source code of the Service except as permitted by applicable law",
         false
        ]
       ],
       [
        [
         "Upload or transmit any malicious code, viruses, or harmful content",
         false
        ]
       ],
       [
        [
         "Use the Service to provide clinical care outside the professional and legal framework applicable to your practice without appropriate licences and safeguards",
         false
        ]
       ],
       [
        [
         "Misrepresent your identity, qualifications, or affiliation",
         false
        ]
       ],
       [
        [
         "Upload information that you are not legally authorised to collect, disclose or process, or use the Service to unlawfully access, disclose or distribute another person’s information",
         false
        ]
       ],
       [
        [
         "Use public links or sharing features in a way that exposes client information to people who are not authorised to receive it, or fail to take reasonable steps to protect such links and access credentials",
         false
        ]
       ]
      ]
     }
    ]
   },
   {
    "heading": "7. Intellectual Property",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "The Service, including its design, software, text, graphics, logos and all related intellectual property, is owned by Auradeck or its licensors and is protected by Indian and international intellectual-property laws. You are granted a limited, non-exclusive, non-transferable, revocable licence to use the Service solely for your legitimate professional practice in accordance with these Terms.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "You retain all rights in the content you create or upload (client records, notes, worksheets, invoices, etc.). By using the Service you grant us a limited licence to host, process and display that content solely for the purpose of providing the Service to you. We may use aggregated or de-identified information about use of the Service, which does not identify you or any of your clients, to analyse and improve the Service.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "8. Google Sign-In and Google Calendar (Optional)",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "Certain features of the Service rely on Google APIs. These features are entirely optional. If you choose to use them:",
        false
       ]
      ]
     },
     {
      "k": "ul",
      "items": [
       [
        [
         "Google Sign-In: ",
         true
        ],
        [
         "We receive your name, email address and profile picture to create and identify your account.",
         false
        ]
       ],
       [
        [
         "Google Calendar: ",
         true
        ],
        [
         "We create calendar events (with Google Meet links where applicable) for sessions you schedule and read the times of other events so that your Auradeck calendar can show busy periods and help avoid double-booking. You may disconnect at any time from Settings or revoke access in your Google Account.",
         false
        ]
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Auradeck’s use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. We do not sell Google user data, use it for advertising, or use it to train AI models. Full details are set out in our Privacy Policy.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "9. Fees, Early Access and Payment",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "During the early-access period the Service is offered free of charge and no payment card is required. We reserve the right to introduce paid plans in the future. Any such change will be communicated to you by email with reasonable advance notice (at least 14 days). Continued use after a paid plan takes effect will constitute acceptance of the applicable fees and billing terms that will be published at that time.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Invoices generated through the Service for your clients are your responsibility. Auradeck does not process client payments on your behalf beyond providing the tools (GST calculation, UPI QR links, payment tracking) that enable you to do so.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "10. Disclaimers",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "THE SERVICE IS PROVIDED “AS IS” AND “AS AVAILABLE” WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED OR STATUTORY, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR COMPLETELY SECURE.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Auradeck is a practice-management tool only. It does not provide medical, psychological or legal advice. You remain solely responsible for all clinical decisions, professional judgements and the care you provide to your clients. Screening tools (PHQ-9, GAD-7, etc.) are aids only and must not replace your professional assessment.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "We do not guarantee that the Service will meet every regulatory or professional-body requirement applicable to your practice. You are responsible for ensuring your use of the Service complies with all laws and codes that govern your profession, including the Mental Healthcare Act, 2017 and any applicable telemedicine or tele-psychology guidelines.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "The Service may be unavailable temporarily for maintenance, updates, outages, third-party failures or events beyond our reasonable control. We may modify, suspend or discontinue a feature where reasonably necessary for security, legal compliance or product operations. We will endeavour to give advance notice of material planned changes where reasonably practicable. You should maintain appropriate independent records and backups and should not rely on uninterrupted availability of the Service for urgent or time-critical clinical activity.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "11. Limitation of Liability",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "To the maximum extent permitted by applicable law, Auradeck and its operators, employees and agents shall not be liable for any indirect, incidental, special, consequential, punitive or exemplary damages, or for any loss of profits, data, goodwill or business opportunities, arising out of or related to your use of (or inability to use) the Service, even if we have been advised of the possibility of such damages.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "12. Indemnification",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "You agree to indemnify, defend and hold harmless Auradeck and its officers, directors, employees and agents from and against any claims, liabilities, damages, losses and expenses (including reasonable legal fees) arising out of or related to: (a) your use of the Service; (b) your breach of these Terms; (c) your violation of any law or the rights of any third party (including your clients); or (d) any content or data you upload or process through the Service. This indemnity does not apply to the extent the claim arises from our own fraud, wilful misconduct or gross negligence.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "13. Termination",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "You may stop using the Service and request deletion of your account at any time by contacting us at privacy@getauradeck.com or hello@getauradeck.com. We will, within a reasonable period, assist you in exporting your practice data in a commonly used electronic format and will delete personal data we process on your behalf (subject to any legal retention obligations), providing written confirmation of deletion on request.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "We may suspend or terminate your access immediately if you materially breach these Terms, if required by law, or if we discontinue the Service. We will provide notice where reasonably practicable.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Upon termination, your right to use the Service ceases. Provisions that by their nature should survive (including intellectual-property rights, disclaimers, limitation of liability, indemnification, data-processing obligations and governing law) will survive termination.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "14. Changes to these Terms",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "We may update these Terms from time to time. Material changes will be notified to you by email at least fourteen (14) days before they take effect, or such longer period as applicable law requires. Where a change materially affects your rights, obligations, fees or the processing of personal data and applicable law requires consent or affirmative acceptance, we will obtain it. If you do not agree, you must stop using the affected Service and may request account deletion and data export in accordance with these Terms and the Privacy Policy. Continued use will constitute acceptance only where such acceptance is legally effective and permitted; it will not replace an affirmative consent that the law requires.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "15. Governing Law and Dispute Resolution",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "These Terms are governed by and construed in accordance with the laws of India. Subject to any mandatory consumer-protection or other non-derogable provisions of Indian law, disputes arising out of or relating to these Terms or the Service shall be brought before the competent courts in India that have jurisdiction under applicable law. Nothing in this clause limits any non-excludable right to bring proceedings before a competent consumer forum or other statutory authority.",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Before initiating formal legal proceedings, the parties agree to attempt in good faith to resolve the dispute through informal discussions for a period of at least fifteen (15) days after one party notifies the other in writing of the dispute.",
        false
       ]
      ]
     }
    ]
   },
   {
    "heading": "16. General Provisions",
    "blocks": [
     {
      "k": "ul",
      "items": [
       [
        [
         "Entire agreement. ",
         true
        ],
        [
         "These Terms, together with the Privacy Policy, constitute the entire agreement between you and Auradeck regarding the Service and supersede all prior or contemporaneous understandings.",
         false
        ]
       ],
       [
        [
         "Severability. ",
         true
        ],
        [
         "If any provision is held invalid or unenforceable by a competent court, the remaining provisions continue in full force and effect.",
         false
        ]
       ],
       [
        [
         "No waiver. ",
         true
        ],
        [
         "Failure to enforce any right or provision does not constitute a waiver of that right or provision.",
         false
        ]
       ],
       [
        [
         "Assignment. ",
         true
        ],
        [
         "You may not assign or transfer these Terms without our prior written consent. We may assign them in connection with a merger, acquisition, corporate reorganisation or sale of assets.",
         false
        ]
       ],
       [
        [
         "Force majeure. ",
         true
        ],
        [
         "We are not liable for any failure or delay in performance caused by circumstances beyond our reasonable control, including acts of God, natural disasters, war, terrorism, riots, embargoes, acts of civil or military authorities, fire, floods, accidents, strikes, or shortages of transportation, facilities, fuel, energy, labour or materials.",
         false
        ]
       ],
       [
        [
         "Independent parties. These Terms do not create a partnership, employment, agency, fiduciary or joint-venture relationship between you and Auradeck. You may not represent that you have authority to bind Auradeck.",
         false
        ]
       ]
      ]
     }
    ]
   },
   {
    "heading": "17. Contact and Grievance Redressal",
    "blocks": [
     {
      "k": "p",
      "segs": [
       [
        "For questions about these Terms, the Service, or to exercise your rights under the DPDP Act, please contact:",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Auradeck",
        true
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Email (general): hello@getauradeck.com",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "Email (privacy / data protection / grievance): privacy@getauradeck.com",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "India",
        false
       ]
      ]
     },
     {
      "k": "p",
      "segs": [
       [
        "We will acknowledge grievances related to personal data within a reasonable time and endeavour to resolve them in accordance with the DPDP Act and applicable rules. You may also approach the Data Protection Board of India as provided under the DPDP Act.",
        false
       ]
      ]
     }
    ]
   }
  ]
 }
};
