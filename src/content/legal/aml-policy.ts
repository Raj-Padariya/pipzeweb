import type { LegalDoc } from "./types";

export const amlPolicy: LegalDoc = {
  slug: "aml-policy",
  title: "Anti-Money Laundering (AML) Policy",
  summary: "Our commitment to preventing financial crime and maintaining the highest standards of integrity and compliance.",
  lastUpdated: "December 03, 2026",
  sections: [
    {
      id: "introduction",
      heading: "1. Introduction",
      blocks: [
        'Pipze Market Limited ("we," "our," or "us") is committed to maintaining the highest standards of integrity and compliance with anti-money laundering (AML) and counter-terrorism financing (CTF) regulations. This policy outlines our commitment to preventing money laundering and terrorist financing activities through our services.',
        "We are committed to complying with all applicable AML/CTF laws and regulations in the jurisdictions where we operate, including but not limited to the Financial Action Task Force (FATF) recommendations and local regulatory requirements.",
      ],
    },
    {
      id: "policy-objectives",
      heading: "2. Policy Objectives",
      blocks: [
        "The objectives of this AML Policy are to:",
        {
          list: [
            "Prevent money laundering and terrorist financing activities",
            "Ensure compliance with applicable AML/CTF laws and regulations",
            "Protect our company and clients from financial crime risks",
            "Maintain the integrity of the financial system",
            "Establish clear procedures for identifying and reporting suspicious activities",
          ],
        },
      ],
    },
    {
      id: "risk-assessment",
      heading: "3. Risk Assessment",
      blocks: [
        "We conduct regular risk assessments to identify and evaluate money laundering and terrorist financing risks associated with our business activities. Our risk assessment considers:",
        {
          list: [
            "Client risk factors (geography, business type, transaction patterns)",
            "Product and service risk factors",
            "Geographic risk factors",
            "Delivery channel risk factors",
            "Technology and new payment methods risk factors",
          ],
        },
      ],
    },
    {
      id: "customer-due-diligence",
      heading: "4. Customer Due Diligence (CDD)",
      blocks: [
        { h: "4.1 Standard CDD" },
        "We apply standard CDD measures to all clients, including:",
        {
          list: [
            "Verification of client identity using reliable, independent sources",
            "Identification of beneficial owners",
            "Understanding the nature and purpose of the business relationship",
            "Ongoing monitoring of the business relationship",
          ],
        },
        { h: "4.2 Enhanced Due Diligence (EDD)" },
        "Enhanced due diligence is applied to higher-risk clients, including:",
        {
          list: [
            "Politically exposed persons (PEPs)",
            "Clients from high-risk jurisdictions",
            "Clients with complex ownership structures",
            "Clients with unusual transaction patterns",
          ],
        },
      ],
    },
    {
      id: "transaction-monitoring",
      heading: "5. Transaction Monitoring",
      blocks: [
        "We implement comprehensive transaction monitoring systems to detect suspicious activities, including:",
        {
          list: [
            "Unusual transaction patterns or volumes",
            "Transactions inconsistent with client profiles",
            "Complex or unusual transactions",
            "Transactions involving high-risk jurisdictions",
            "Transactions with no apparent economic or lawful purpose",
          ],
        },
      ],
    },
    {
      id: "suspicious-activity",
      heading: "6. Suspicious Activity Reporting",
      blocks: [
        "Our employees are trained to identify and report suspicious activities. When suspicious activity is detected:",
        {
          list: [
            "Immediate reporting to the Compliance Officer",
            "Documentation of all relevant details",
            "Assessment of whether a suspicious activity report (SAR) is required",
            "Filing of SARs with relevant authorities when necessary",
            "Maintenance of confidentiality of SAR filings",
          ],
        },
      ],
    },
    {
      id: "record-keeping",
      heading: "7. Record Keeping",
      blocks: [
        "We maintain comprehensive records in accordance with regulatory requirements:",
        {
          list: [
            "Client identification and verification documents",
            "Transaction records for at least 5 years",
            "CDD and EDD documentation",
            "Suspicious activity reports and supporting documentation",
            "Training records and compliance reports",
          ],
        },
      ],
    },
    {
      id: "employee-training",
      heading: "8. Employee Training",
      blocks: [
        "All employees receive regular AML/CTF training, including:",
        {
          list: [
            "Recognition of suspicious activities",
            "CDD and EDD procedures",
            "Reporting requirements and procedures",
            "Regulatory updates and changes",
            "Consequences of non-compliance",
          ],
        },
      ],
    },
    {
      id: "compliance-officer",
      heading: "9. Compliance Officer",
      blocks: [
        "We have designated a Compliance Officer responsible for:",
        {
          list: [
            "Overseeing AML/CTF compliance",
            "Reviewing and updating policies and procedures",
            "Conducting risk assessments",
            "Ensuring proper training and awareness",
            "Liaising with regulatory authorities",
          ],
        },
      ],
    },
    {
      id: "sanctions-compliance",
      heading: "10. Sanctions Compliance",
      blocks: [
        "We maintain compliance with international sanctions programs:",
        {
          list: [
            "Regular screening against sanctions lists",
            "Blocking transactions involving sanctioned entities",
            "Reporting blocked transactions to relevant authorities",
            "Maintaining up-to-date sanctions screening systems",
          ],
        },
      ],
    },
    {
      id: "third-party-relationships",
      heading: "11. Third-Party Relationships",
      blocks: [
        "We conduct due diligence on third-party relationships:",
        {
          list: [
            "Assessment of third-party AML/CTF controls",
            "Regular review of third-party relationships",
            "Contractual requirements for AML/CTF compliance",
            "Monitoring of third-party performance",
          ],
        },
      ],
    },
    {
      id: "regulatory-reporting",
      heading: "12. Regulatory Reporting",
      blocks: [
        "We maintain open communication with regulatory authorities:",
        {
          list: [
            "Timely submission of required reports",
            "Cooperation with regulatory inquiries",
            "Prompt notification of material compliance issues",
            "Regular regulatory updates and consultations",
          ],
        },
      ],
    },
    {
      id: "policy-review",
      heading: "13. Policy Review and Updates",
      blocks: [
        "This AML Policy is reviewed and updated regularly to ensure:",
        {
          list: [
            "Compliance with current regulatory requirements",
            "Effectiveness of implemented measures",
            "Integration of lessons learned from incidents",
            "Alignment with industry best practices",
          ],
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact Information",
      blocks: [
        "For questions about this AML Policy or to report suspicious activities, please contact us:",
        {
          terms: [
            ["Compliance Officer", "compliance@pipze.com — For AML policy and compliance inquiries"],
            ["General Support", "support@pipze.com — For general account and service support"],
            ["Phone Support", "+1 7195639171 — Available during business hours"],
            ["Registered Address", "Ground Floor, The Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia — Our official business address"],
          ],
        },
        {
          title: "Important Notice",
          note: "If you suspect any suspicious activity or have concerns about potential money laundering, please report it immediately to our Compliance Officer. Your cooperation helps maintain the integrity of our financial system.",
        },
      ],
    },
  ],
};
