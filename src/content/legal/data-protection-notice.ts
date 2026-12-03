import type { LegalDoc } from "./types";

export const dataProtectionNotice: LegalDoc = {
  slug: "data-protection-notice",
  title: "Data Protection Notice",
  summary: "Your privacy and data rights are our priority. Learn how we protect your information and your rights under data protection laws.",
  lastUpdated: "December 03, 2026",
  sections: [
    {
      id: "introduction",
      heading: "1. Introduction",
      blocks: [
        'This Data Protection Notice explains how Pipze Market Limited ("we," "our," or "us") collects, uses, and protects your personal information in accordance with applicable data protection laws, including the General Data Protection Regulation (GDPR) and other relevant privacy regulations.',
        "We are committed to protecting your privacy and ensuring that your personal data is processed lawfully, fairly, and transparently.",
      ],
    },
    {
      id: "data-controller",
      heading: "Data Controller Information",
      blocks: [
        {
          terms: [
            ["Data Controller", "Pipze Market Limited"],
            ["Registration Number", "2025-00182"],
            ["Address", "Ground Floor, The Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia"],
            ["Email", "privacy@pipze.com"],
            ["Phone", "+1 7195639171"],
          ],
        },
      ],
    },
    {
      id: "personal-data",
      heading: "3. Personal Data We Collect",
      blocks: [
        { h: "3.1 Identity and Contact Information" },
        {
          list: [
            "Full name, date of birth, and nationality",
            "Email address and phone number",
            "Physical address and proof of address",
            "Government-issued identification documents",
            "Passport or national ID details",
          ],
        },
        { h: "3.2 Financial and Trading Information" },
        {
          list: [
            "Bank account details and payment information",
            "Trading history and transaction records",
            "Account balances and positions",
            "Risk assessment and suitability information",
            "Source of funds documentation",
          ],
        },
        { h: "3.3 Technical and Usage Information" },
        {
          list: [
            "IP address and device information",
            "Browser type and operating system",
            "Website usage patterns and preferences",
            "Login times and session data",
            "Communication preferences",
          ],
        },
      ],
    },
    {
      id: "legal-basis",
      heading: "4. Legal Basis for Processing",
      blocks: [
        "We process your personal data based on the following legal grounds:",
        { h: "4.1 Contract Performance" },
        "Processing is necessary for the performance of our contract with you, including:",
        {
          list: [
            "Account opening and maintenance",
            "Order execution and trade processing",
            "Risk management and compliance",
            "Customer support and communication",
          ],
        },
        { h: "4.2 Legal Obligations" },
        "Processing is necessary to comply with legal obligations, including:",
        {
          list: [
            "Anti-money laundering regulations",
            "Financial services regulations",
            "Tax reporting requirements",
            "Regulatory compliance obligations",
          ],
        },
        { h: "4.3 Legitimate Interests" },
        "Processing is necessary for our legitimate interests, including:",
        {
          list: [
            "Fraud prevention and security",
            "Service improvement and development",
            "Marketing and business development",
            "Risk assessment and management",
          ],
        },
        { h: "4.4 Consent" },
        "Where required, we will obtain your explicit consent for specific processing activities, such as marketing communications or data sharing with third parties.",
      ],
    },
    {
      id: "data-usage",
      heading: "5. How We Use Your Data",
      blocks: [
        "We use your personal data for the following purposes:",
        {
          list: [
            "Providing and maintaining our trading services",
            "Processing transactions and managing your account",
            "Complying with legal and regulatory requirements",
            "Preventing fraud and ensuring security",
            "Providing customer support and communication",
            "Improving our services and user experience",
            "Conducting risk assessments and due diligence",
            "Marketing and business development (with consent)",
          ],
        },
      ],
    },
    {
      id: "data-sharing",
      heading: "6. Data Sharing and Transfers",
      blocks: [
        { h: "6.1 Internal Sharing" },
        "Your data may be shared internally between different departments for legitimate business purposes, such as account management, compliance, and customer support.",
        { h: "6.2 Third-Party Sharing" },
        "We may share your data with third parties in the following circumstances:",
        {
          list: [
            "Service providers who assist in our operations",
            "Regulatory authorities and law enforcement",
            "Financial institutions for payment processing",
            "Legal and professional advisors",
            "Other parties with your explicit consent",
          ],
        },
        { h: "6.3 International Transfers" },
        "Your data may be transferred to and processed in countries outside your jurisdiction. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards.",
      ],
    },
    {
      id: "data-security",
      heading: "7. Data Security",
      blocks: [
        "We implement comprehensive security measures to protect your personal data:",
        {
          list: [
            "Encryption of sensitive data in transit and at rest",
            "Access controls and authentication mechanisms",
            "Regular security assessments and penetration testing",
            "Employee training on data protection",
            "Incident response and breach notification procedures",
            "Physical and environmental security controls",
          ],
        },
      ],
    },
    {
      id: "data-retention",
      heading: "8. Data Retention",
      blocks: [
        "We retain your personal data for as long as necessary to fulfill the purposes outlined in this notice, unless a longer retention period is required or permitted by law:",
        {
          list: [
            "Account information: Duration of account plus 7 years",
            "Transaction records: 7 years from transaction date",
            "Identity verification documents: 7 years from account closure",
            "Marketing data: Until consent withdrawal or 2 years",
            "Compliance records: As required by applicable regulations",
          ],
        },
      ],
    },
    {
      id: "your-rights",
      heading: "9. Your Data Rights",
      blocks: [
        "Depending on your jurisdiction, you may have the following rights regarding your personal data:",
        { h: "9.1 Access and Information" },
        { list: ["Right to access your personal data", "Right to information about processing", "Right to data portability"] },
        { h: "9.2 Control and Correction" },
        { list: ["Right to correct inaccurate data", "Right to complete incomplete data", "Right to restrict processing", "Right to object to processing"] },
        { h: "9.3 Deletion and Withdrawal" },
        { list: ["Right to delete your data", "Right to withdraw consent", 'Right to erasure ("right to be forgotten")'] },
        { h: "9.4 Automated Decision Making" },
        {
          list: [
            "Right to human review of automated decisions",
            "Right to challenge automated profiling",
            "Right to explanation of decision logic",
          ],
        },
      ],
    },
    {
      id: "exercising-rights",
      heading: "10. Exercising Your Rights",
      blocks: [
        "To exercise your data rights, please contact us using the information provided below. We will respond to your request within 30 days, unless additional time is required due to complexity or volume.",
        "We may need to verify your identity before processing certain requests. We will not charge you for exercising your rights, except in cases of manifestly unfounded or excessive requests.",
      ],
    },
    {
      id: "cookies",
      heading: "11. Cookies and Tracking Technologies",
      blocks: [
        "We use cookies and similar technologies to enhance your experience and analyze website usage. For detailed information about our use of cookies, please refer to our Cookie Policy.",
        "You can control cookie settings through your browser preferences and withdraw consent for non-essential cookies at any time.",
      ],
    },
    {
      id: "breach-notification",
      heading: "12. Data Breach Notification",
      blocks: [
        "In the event of a personal data breach that poses a risk to your rights and freedoms, we will:",
        {
          list: [
            "Notify relevant supervisory authorities within 72 hours",
            "Inform affected individuals without undue delay",
            "Document all breach details and remedial actions",
            "Implement measures to prevent future breaches",
          ],
        },
      ],
    },
    {
      id: "changes",
      heading: "13. Changes to This Notice",
      blocks: [
        "We may update this Data Protection Notice from time to time to reflect changes in our practices or applicable laws. We will notify you of any material changes by:",
        { list: ["Posting the updated notice on our website", "Sending email notifications to registered users", 'Updating the "Last updated" date'] },
      ],
    },
    {
      id: "contact",
      heading: "Contact Information",
      blocks: [
        "For questions about this notice or to exercise your data rights, please contact us:",
        {
          terms: [
            ["Data Protection Officer", "privacy@pipze.com — For privacy and data rights inquiries"],
            ["General Support", "support@pipze.com — For general account and service support"],
            ["Phone Support", "+1 7195639171 — Available during business hours"],
            ["Registered Address", "Ground Floor, The Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia — Our official business address"],
          ],
        },
        {
          title: "Important Notice",
          note: "You also have the right to lodge a complaint with your local data protection authority if you believe we have not addressed your concerns adequately.",
        },
      ],
    },
  ],
};
