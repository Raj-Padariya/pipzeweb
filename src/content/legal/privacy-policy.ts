import type { LegalDoc } from "./types";

export const privacyPolicy: LegalDoc = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  summary: "How we collect, use, and protect your personal information",
  intro: [
    {
      terms: [
        ["Company", "Pipze Market Limited — Financial Services Provider"],
        ["Registration", "International Business Company in Saint Lucia"],
        ["Registration Number", "2025-00182"],
        ["Registered Address", "Ground Floor, The Sotheby Building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia"],
        ["Website", "www.pipze.com"],
        ["Services", "Foreign Exchange Contracts (FX), Contracts for Differences (CFD), eWallet Services"],
      ],
    },
    {
      title: "Important Notice",
      note: "By using our website and services, you agree to be bound by this privacy policy. This policy sets out how we collect, process, and protect your personal information in accordance with applicable data protection regulations.",
    },
  ],
  sections: [
    {
      id: "privacy-commitment",
      heading: "Privacy Commitment",
      blocks: [
        "We understand your concerns about how we handle your personal information. This privacy statement outlines our current policies and demonstrates our commitment to your privacy. Your rights and our obligations regarding the collection and handling of personal information are governed by applicable privacy legislation including the Privacy Act 1993.",
        { list: ["Transparent data handling practices", "Strong security measures", "Respect for your rights", "Legal compliance"] },
      ],
    },
    {
      id: "purpose-of-processing",
      heading: "Purpose of Information Processing",
      blocks: [
        "We are required to maintain certain personal information about individuals to satisfy our operational and legal obligations. We recognize the importance of correct and lawful treatment of personal information as it helps maintain confidence in our organization.",
        {
          terms: [
            ["Account Management", "Opening and maintaining your trading and eWallet accounts"],
            ["Transaction Processing", "Conducting business transactions effectively and securely"],
            ["Asset Protection", "Safeguarding your assets and maintaining privacy"],
            ["Compliance", "Meeting legal requirements as registered in Saint Lucia"],
          ],
        },
        { h: "How We Use Your Information" },
        {
          list: [
            "Verifying your identity and contact information",
            "Establishing and maintaining business relationships",
            "Setting up and managing your trading accounts",
            "Processing and executing trading orders",
            "Handling payments and withdrawals",
            "Improving our services and user experience",
            "Communicating important updates and offers",
            "App analytics and performance monitoring through Facebook integration",
            "User behavior analysis for service improvement",
            "Marketing and advertising optimization",
          ],
        },
      ],
    },
    {
      id: "principles",
      heading: "Principles of Information Processing",
      blocks: [
        "All personal information is processed according to these fundamental principles:",
        {
          ordered: true,
          list: [
            "Fair & Lawful — Processed fairly and lawfully at all times",
            "Specified Purpose — Used only for lawful, specified purposes",
            "Adequate & Relevant — Collected data is adequate, relevant, and not excessive",
            "Time Limited — Not kept longer than necessary",
            "Rights Respected — Processed in accordance with individual rights",
            "Secure — Protected with appropriate security measures",
            "Protected Transfer — Not transferred without adequate protection",
          ],
        },
      ],
    },
    {
      id: "information-we-collect",
      heading: "Personal Information We Collect",
      blocks: [
        "We may collect and process various types of data to provide you with our services:",
        { h: "Personal Details" },
        { list: ["Name, address, and contact information", "Date of birth and nationality", "Occupation and employer details"] },
        { h: "Financial Information" },
        { list: ["Source of funds and wealth", "Account balances and transaction history", "Payment and withdrawal details"] },
        { h: "Trading Information" },
        { list: ["Trading orders and execution results", "Account activity and preferences", "Platform usage patterns"] },
        { h: "Technical Data" },
        { list: ["IP addresses and device information", "Website activity and logs", "Browser and system details"] },
        { h: "AML/CFT Compliance Documentation" },
        "To comply with Anti-Money Laundering and Counter-Financing of Terrorism regulations, we collect:",
        { list: ["Government-issued ID documents", "Proof of address documents", "Bank statements and financial records", "Source of funds documentation"] },
      ],
    },
    {
      id: "facebook-analytics",
      heading: "Facebook Analytics and Data Sharing",
      blocks: [
        { h: "Facebook App Events Integration" },
        "Our mobile application uses Facebook App Events to collect and share data for analytics and advertising purposes. This integration helps us improve our services and provide a better user experience.",
        { h: "Data Collected and Shared with Facebook" },
        "We collect and share the following types of data with Facebook (Meta):",
        { h: "App Usage Analytics" },
        {
          list: [
            "App launch events and session data",
            "Feature usage patterns and user interactions",
            "Session duration and app performance metrics",
            "Trading activity patterns and account events",
            "User engagement and behavior analytics",
          ],
        },
        { h: "Data Processing" },
        {
          list: [
            "Data is collected automatically when you use our mobile app",
            "Information is transmitted to Facebook servers every 30 seconds",
            "Facebook processes this data for analytics and advertising purposes",
            "Data may be used by Facebook for personalized advertising",
          ],
        },
        { h: "Purpose of Facebook Data Collection" },
        {
          terms: [
            ["Analytics", "Monitor app performance and user behavior"],
            ["App Improvement", "Enhance user experience and app functionality"],
            ["Advertising", "Facebook may use data for targeted advertising"],
            ["Business Intelligence", "Understand user preferences and app usage patterns"],
          ],
        },
        { h: "Facebook Data Usage" },
        "Facebook processes this data according to their Privacy Policy and may use it for:",
        {
          list: [
            "App analytics and performance insights",
            "Advertising and marketing purposes",
            "User behavior analysis",
            "Service improvement recommendations",
          ],
        },
        { h: "User Control and Opt-Out" },
        {
          list: [
            "Data collection is currently required for app functionality",
            "Users can control Facebook data collection through their Facebook account settings",
            "Facebook provides tools to manage data sharing preferences",
            "Users can request data deletion through Facebook's data management tools",
          ],
        },
      ],
    },
    {
      id: "your-rights",
      heading: "Your Rights",
      blocks: [
        "As a data subject, you have comprehensive rights regarding your personal information:",
        {
          terms: [
            ["Right to Access", "Obtain information about whether your personal data is being processed and request copies of your data"],
            ["Right to Rectification", "Request correction of inaccurate or incomplete personal information"],
            ["Right to Erasure", "Request deletion of your personal information under certain legal grounds"],
            ["Right to Restriction", "Request limitation of processing under specific circumstances"],
            ["Data Portability", "Receive your data in a structured, machine-readable format"],
            ["Right to Object", "Object to processing based on your particular situation"],
            [
              "Right to Data Portability and Third-Party Control",
              "Request information about data shared with third parties and control third-party data collection through their respective platforms",
            ],
          ],
        },
        {
          title: "Important Legal Note",
          note: "As a financial services provider, we must retain certain personal information to comply with FATF recommendations, Anti-money laundering regulations, and other applicable legislation. Some data erasure requests may not affect information required for legal compliance.",
        },
      ],
    },
    {
      id: "information-sharing",
      heading: "Information Sharing",
      blocks: [
        { h: "Third-Party Data Sharing" },
        "We share certain data with third-party service providers to enhance our services:",
        { h: "Facebook (Meta) - Analytics and Advertising Partner" },
        {
          terms: [
            ["Purpose", "App analytics, performance monitoring, and advertising"],
            ["Data Shared", "App usage patterns, session data, user interactions, trading activities"],
            ["Processing", "Data is processed by Facebook according to their Privacy Policy"],
            ["User Control", "Users can manage Facebook data collection through Facebook account settings"],
          ],
        },
        { h: "Data Sharing Purposes" },
        {
          terms: [
            ["Service Enhancement", "Improve app performance and user experience"],
            ["Analytics", "Understand user behavior and app usage patterns"],
            ["Marketing", "Optimize advertising and promotional campaigns"],
            ["Business Intelligence", "Make data-driven decisions for service improvement"],
          ],
        },
      ],
    },
    {
      id: "security-measures",
      heading: "Security Measures",
      blocks: [
        "We implement comprehensive security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.",
        { h: "Security Protocols" },
        {
          terms: [
            ["Data Encryption", "All sensitive data is encrypted using industry-standard encryption protocols"],
            ["Access Controls", "Multi-factor authentication and role-based access controls"],
            ["Network Security", "Firewalls, intrusion detection, and secure network protocols"],
            ["Audit Logging", "Comprehensive logging of all data access and modifications"],
          ],
        },
      ],
    },
    {
      id: "data-storage",
      heading: "Data Storage",
      blocks: [
        "We implement appropriate technical and organizational measures to ensure the security of your personal data during storage and transmission.",
        { h: "Storage Methods" },
        {
          terms: [
            ["Secure Servers", "Data is stored on secure, encrypted servers with access controls"],
            ["Encryption", "All sensitive data is encrypted both in transit and at rest"],
            ["Access Control", "Strict access controls limit who can view your personal information"],
          ],
        },
      ],
    },
    {
      id: "data-retention",
      heading: "Data Retention",
      blocks: [
        "We retain your personal information only for as long as necessary to fulfill the purposes outlined in this privacy policy.",
        { h: "Retention Periods" },
        {
          terms: [
            ["Account Information", "Retained for the duration of your account plus 7 years for legal compliance"],
            ["Trading Data", "Retained for 7 years as required by financial regulations"],
            ["Analytics Data", "Retained for business purposes and service improvement"],
          ],
        },
        { h: "Facebook Analytics Data" },
        {
          list: [
            "App usage analytics data is retained for business purposes",
            "Facebook may retain data according to their own retention policies",
            "Users can request data deletion through Facebook's data management tools",
            "Historical analytics data may be retained for service improvement",
          ],
        },
      ],
    },
    {
      id: "data-collection-technologies",
      heading: "Data Collection Technologies",
      blocks: [
        { h: "Mobile App Analytics" },
        "Our mobile application uses Facebook App Events SDK to collect:",
        { list: ["App performance metrics", "User interaction data", "Session information", "Feature usage analytics", "Trading activity patterns"] },
        { h: "Automatic Data Collection" },
        {
          list: [
            "Data collection occurs automatically when using our mobile app",
            "No user action is required to initiate data collection",
            "Collection is necessary for app functionality and improvement",
            "Users cannot opt-out of essential data collection",
          ],
        },
        { h: "Third-Party Integration" },
        {
          list: [
            "Facebook SDK is integrated for analytics and advertising",
            "Data is transmitted to Facebook servers at regular intervals",
            "Facebook processes data according to their own privacy policies",
            "Users can control Facebook data usage through Facebook settings",
          ],
        },
      ],
    },
    {
      id: "cookies-policy",
      heading: "Cookies Policy",
      blocks: [
        "We use cookies and similar technologies to enhance your experience and analyze website usage. For detailed information about our use of cookies, please refer to our Cookie Policy.",
        { h: "Cookie Types and Usage" },
        {
          terms: [
            ["Essential Cookies", "Required for basic website functionality and security"],
            ["Analytics Cookies", "Help us understand how visitors interact with our website"],
            ["Marketing Cookies", "Used for advertising and marketing purposes"],
          ],
        },
        { h: "Cookie Control" },
        "You can control cookie settings through your browser preferences and withdraw consent for non-essential cookies at any time.",
      ],
    },
    {
      id: "disclaimer",
      heading: "Disclaimer",
      blocks: [
        { h: "Risk Warning" },
        "Trading in foreign exchange contracts (FX) and contracts for differences (CFDs) carries a high level of risk and may not be suitable for all investors. You should carefully consider your objectives, financial situation, needs, and level of experience before entering into any margined transactions with Pipze Market Limited.",
        { h: "Key Risk Factors:" },
        {
          list: [
            "Possibility of sustaining losses in excess of your initial deposit",
            "High degree of leverage can work against you as well as for you",
            "Market volatility can lead to rapid changes in trading conditions",
            "Past performance is not indicative of future results",
          ],
        },
        { title: "Important", note: "You should seek independent financial advice if you do not understand the risks involved in trading these products." },
      ],
    },
    {
      id: "restricted-regions",
      heading: "Restricted Regions",
      blocks: [
        { h: "Jurisdictions and Restrictions" },
        "Pipze Market Limited does not offer its services to the residents of certain jurisdictions such as Afghanistan, Cote d'Ivoire, Cuba, Iran, Libya, Myanmar, North Korea, Sudan, Puerto Rico, USA, Syria, and Yemen. Please check Restricted Countries.",
        { h: "Specifically Restricted Jurisdictions:" },
        {
          list: ["Afghanistan", "Cote d'Ivoire", "Cuba", "Iran", "Libya", "Myanmar", "North Korea", "Sudan", "Puerto Rico", "USA", "Syria", "Yemen"],
        },
        { h: "Additional Information:" },
        {
          list: [
            "This list may be updated from time to time",
            "Please refer to our Restricted Countries page for the most current information",
            "Residents of these jurisdictions cannot access our services",
            "It is your responsibility to ensure compliance with local laws",
          ],
        },
        {
          title: "Important",
          note: "This restriction list is based on regulatory requirements and international sanctions. For the most up-to-date information, please refer to our dedicated Restricted Countries page.",
        },
      ],
    },
    {
      id: "contact-information",
      heading: "Contact Information",
      blocks: [
        { h: "Get in Touch" },
        "If you have questions about this Privacy Policy or wish to exercise your rights, please contact us. We are committed to addressing your privacy concerns promptly and professionally.",
        {
          terms: [
            ["Email Support", "support@pipze.com — For general privacy inquiries and data requests"],
            ["Phone Support", "+1 7195639171 — Direct line for urgent privacy matters"],
            ["Registered Office", "Ground Floor, The Sotheby Building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia — Our official registered address"],
            ["Physical Office", "1st Floor, Place Creole Building, Roadney Village, Roadney Bay, Gros Islet — Our operational office location"],
            ["Response Time", "Within 30 days — We will respond to all privacy requests within 30 days"],
            [
              "Facebook Data Inquiries",
              "For questions about Facebook data collection and usage — Use Facebook's Data Management Tools or contact Facebook directly through their privacy center",
            ],
          ],
        },
        { h: "Complaints & Disputes" },
        "If you believe your rights under this Privacy Policy or applicable legislation have been infringed and we have not adequately addressed your concerns, you have the right to lodge a complaint with a supervisory authority or before a competent court.",
      ],
    },
  ],
};
