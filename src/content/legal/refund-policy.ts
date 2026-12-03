import type { LegalDoc } from "./types";

export const refundPolicy: LegalDoc = {
  slug: "refund-policy",
  title: "Refund Policy",
  summary: "Terms and conditions for refunds and cancellations",
  sections: [
    {
      id: "refund-overview",
      heading: "Refund Policy Overview",
      blocks: [
        "The Company may go for an exception in some cases when it is necessary to return payment made by the credit card, but only if the Client justifies the reason of doing this. The Client may submit a request to refund in case service not provided or not as described, the service received is not functioning appropriately. A refund is possible in case when the account had been deposited, but no trades were done and is made only on the credit card that was used for depositing.",
        { h: "When Refunds Are Available" },
        { list: ["Credit Card Payments", "Service Not Provided", "Service Not Functioning", "Unused Deposits"] },
      ],
    },
    {
      id: "refund-process",
      heading: "Refund Request Process",
      blocks: [
        "In order to start the return process the Client shall submit a cancellation request by emailing to support@pipze.com. A cancellation request shall contain the following information at least but not limited to:",
        { h: "Steps to Request a Refund" },
        "Follow these steps to initiate your refund request",
        {
          ordered: true,
          list: [
            "Contact Finance — Send your cancellation request to support@pipze.com",
            "Provide Information — Include all required details and documentation",
            "Wait for Processing — Allow time for review and processing",
          ],
        },
      ],
    },
    {
      id: "required-info",
      heading: "Required Information",
      blocks: [
        "A cancellation request shall contain the following information at least but not limited to:",
        {
          terms: [
            ["Full Name of the Client", "Your complete legal name as it appears on official documents"],
            ["Residential Address", "Your current residential address for verification purposes"],
            ["Contact Information", "Your email address and phone number(s) for communication"],
            ["Trading Account Number(s)", "Your trading account number(s) associated with the payment"],
            ["Payment Details", "Initial payment amount, date of payment, and payment method used"],
            ["Payment Identification", "Payment identification number if available"],
            ["Reason for Cancellation", "Detailed explanation of why you are requesting the refund"],
          ],
        },
        {
          title: "Important Note",
          note: "All the information in a cancellation request submitted to the Company shall be identical to that originally submitted in the initial payment.",
        },
      ],
    },
    {
      id: "refund-conditions",
      heading: "Refund Conditions and Requirements",
      blocks: [
        "All cancellation requests must meet the following conditions and requirements:",
        {
          terms: [
            [
              "Genuine Reasons Required",
              "All cancellation requests shall be for genuine and acceptable reasons, and those reasons shall be described in detail by the Client in the cancellation request.",
            ],
            [
              "7-Day Time Limit",
              "All cancellation requests shall be submitted within 7 days from the moment of the initial payment. The Company shall notify the Client in cases where it is not possible to process the cancellation request due to card scheme or payment institution rules.",
            ],
            [
              "2 Business Days Processing",
              "All cancellation requests shall be processed within 2 business days as per term set by the Client Agreement for claims related to non-trading operations or exceptionally more. The Company shall notify the Client in cases when additional time is required.",
            ],
            [
              "Amount Verification",
              "All cancellation requests shall be reviewed only if the requested amount does not exceed initial payment amount and as well as free margin of trading account.",
            ],
            [
              "Deductions and Expenses",
              "Any charges deducted by the payment institution and also any loss or expense, if suffered or incurred by the Company due to adverse exchange rate fluctuation to be covered from the return amount.",
            ],
          ],
        },
      ],
    },
    {
      id: "contact",
      heading: "Contact Support",
      blocks: [
        "For refund requests or questions about this policy, please contact our finance department:",
        {
          terms: [
            ["Support Department", "support@pipze.com — For refund requests and policy inquiries"],
            ["Phone Support", "+1 7195639171 — Available during business hours"],
            ["Company Address", "Ground Floor, The Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia — Registered office location"],
          ],
        },
      ],
    },
  ],
};
