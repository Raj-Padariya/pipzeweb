import type { LegalDoc } from "./types";

export const generalDisclaimer: LegalDoc = {
  slug: "general-disclaimer",
  title: "General Disclaimer",
  summary: "Important disclaimers about our services and information",
  sections: [
    {
      id: "metaquotes-disclaimer",
      heading: "Metaquotes Disclaimer",
      blocks: [
        "Pipze Market Limited is pleased to offer MT5 Trading Platforms powered by Metaquotes. However, it is imperative to clarify that Metaquotes bears no responsibility for any issues pertaining to Pipze Market Limited offerings or business practices.",
        {
          title: "Important Notice",
          note: "Metaquotes is a third-party software provider and is not responsible for any trading activities, account management, or business operations conducted through Pipze Market Limited.",
        },
      ],
    },
    {
      id: "complaint-procedure",
      heading: "Complaint Procedure",
      blocks: [
        "In the event of any complaints or concerns arising from Pipze Market Limited services, we kindly request that clients initiate direct contact with Pipze Market Limited using the communication channels delineated in this policy.",
        {
          terms: [
            ["Email Support", "Send detailed complaints to our support team"],
            ["Phone Support", "Call our dedicated support line for urgent matters"],
            ["Live Chat", "Get immediate assistance through our chat system"],
            ["Support Ticket", "Create a formal support ticket for tracking"],
          ],
        },
      ],
    },
    {
      id: "client-agreement",
      heading: "Client Agreement & Terms",
      blocks: [
        "Prior to initiating a complaint or raising concerns, clients are urged to carefully review the Client Agreement and Terms and Conditions provided by Pipze Market Limited. These documents contain comprehensive information on the procedures and protocols for registering complaints.",
        {
          title: "Required Reading",
          note: "All clients must read and understand the Client Agreement and Terms and Conditions before engaging in any trading activities. These documents outline your rights, responsibilities, and the proper procedures for filing complaints.",
        },
        { h: "Key Documents to Review:" },
        {
          list: [
            "Client Agreement - Your contract with Pipze Market Limited",
            "Terms and Conditions - Service usage guidelines",
            "Risk Disclosure - Understanding trading risks",
            "Privacy Policy - How we handle your data",
            "Complaint Procedure - How to file complaints",
            "AML Policy - Anti-money laundering procedures",
          ],
        },
      ],
    },
    {
      id: "important-notice",
      heading: "Important Notice",
      blocks: [
        {
          title: "Critical Information",
          note: "Please be advised that clients are refrained from raising concerns, service requests, or any related matters regarding Pipze Market Limited, software providers, gateway provider, or any regulatory bodies that have granted us a license. We appreciate your understanding in this manner.",
        },
        {
          ordered: true,
          list: [
            "Direct Contact — Contact Pipze Market Limited directly for all concerns",
            "Proper Channels — Use official communication channels only",
            "Documentation — Keep records of all communications",
            "Follow Procedures — Adhere to established complaint procedures",
          ],
        },
      ],
    },
    {
      id: "contact-info",
      heading: "Contact Information",
      blocks: [
        "Thank you for choosing Pipze Market Limited as your trading platform. We are committed to delivering a superior trading experience and ensuring that any concerns you may have are addressed in a professional and timely manner.",
        {
          terms: [
            ["Email Support", "support@pipze.com — For general inquiries and complaints"],
            ["Phone Support", "+1 7195639171 — Direct line for urgent matters"],
            ["Registered Office", "Ground Floor, The Sotheby Building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia — Our official registered address"],
            ["Physical Office", "1st Floor, Place Creole Building, Roadney Village, Roadney Bay, Gros Islet — Our operational office location"],
          ],
        },
      ],
    },
  ],
};
