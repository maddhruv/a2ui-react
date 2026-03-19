import { A2UIMessage } from "@/lib/a2ui";
import { createA2UIStream } from "../utils";

const CATALOG_ID = "https://a2ui.org/specification/v0_9/basic_catalog.json";

const faqs = [
  {
    id: "faq-0",
    question: "How do I reset my password?",
    icon: "key",
    iconColor: "#d97706",
    answer:
      'Go to the login page and click "Forgot password?". Enter your registered email address and we will send you a reset link within a few minutes. The link expires after 24 hours. If you do not receive the email, check your spam folder or contact support.',
  },
  {
    id: "faq-1",
    question: "What payment methods do you accept?",
    icon: "credit-card",
    iconColor: "#2563eb",
    answer:
      "We accept all major credit and debit cards (Visa, Mastercard, Amex, Discover), PayPal, Apple Pay, and Google Pay. For annual enterprise plans, we also support ACH bank transfers and invoicing. All transactions are secured with 256-bit SSL encryption.",
  },
  {
    id: "faq-2",
    question: "How do I cancel my subscription?",
    icon: "x-circle",
    iconColor: "#dc2626",
    answer:
      "You can cancel your subscription at any time from your Account Settings under the Billing tab. Click Manage Subscription and then Cancel Plan. Your access continues until the end of the current billing period. No refunds are issued for unused time on monthly plans.",
  },
  {
    id: "faq-3",
    question: "Is there a free trial?",
    icon: "gift",
    iconColor: "#16a34a",
    answer:
      "Yes! All new accounts start with a 14-day free trial on the Pro plan - no credit card required. You have full access to every feature during the trial. At the end, you can choose a paid plan or downgrade to the free tier which includes core features with usage limits.",
  },
  {
    id: "faq-4",
    question: "How do I contact support?",
    icon: "circle-help",
    iconColor: "#9333ea",
    answer:
      "Our support team is available Monday to Friday, 9 AM - 6 PM EST. You can reach us via live chat (the bubble icon in the bottom right), by emailing support@example.com, or by submitting a ticket through the Help Center. Pro and Enterprise customers also have access to priority phone support.",
  },
];

const supportMessages: Array<{ message: A2UIMessage; delay?: number }> = [
  {
    message: {
      version: "v0.9",
      createSurface: { surfaceId: "support-demo", catalogId: CATALOG_ID },
    },
  },
  {
    delay: 150,
    message: {
      version: "v0.9",
      updateComponents: {
        surfaceId: "support-demo",
        components: [
          {
            id: "root",
            component: "Column",
            children: ["title-row", "page-subtitle", "faq-list", "divider", "contact-card"],
            gap: 4,
          },
          {
            id: "title-row",
            component: "Row",
            children: ["title-icon", "page-title"],
            gap: 2,
            align: "center" as const,
          },
          {
            id: "title-icon",
            component: "Icon",
            name: "help-circle",
            size: 24,
            color: "#2563eb",
          },
          {
            id: "page-title",
            component: "Text",
            text: "Help Center",
            variant: "h1",
          },
          {
            id: "page-subtitle",
            component: "Text",
            text: "Find answers to common questions below.",
            variant: "body",
          },
          {
            id: "faq-list",
            component: "Column",
            children: faqs.map((f) => f.id),
            gap: 3,
          },
          ...faqs.flatMap((faq) => [
            {
              id: faq.id,
              component: "Card" as const,
              child: `${faq.id}-content`,
            },
            {
              id: `${faq.id}-content`,
              component: "Column" as const,
              children: [`${faq.id}-header-row`, `${faq.id}-answer`],
              gap: 2,
            },
            {
              id: `${faq.id}-header-row`,
              component: "Row" as const,
              children: [`${faq.id}-icon`, `${faq.id}-title`],
              gap: 2,
              align: "center" as const,
            },
            {
              id: `${faq.id}-icon`,
              component: "Icon" as const,
              name: faq.icon,
              size: 18,
              color: faq.iconColor,
            },
            {
              id: `${faq.id}-title`,
              component: "Text" as const,
              text: faq.question,
              variant: "h3" as const,
            },
            {
              id: `${faq.id}-answer`,
              component: "Text" as const,
              text: faq.answer,
              variant: "body" as const,
            },
          ]),
          { id: "divider", component: "Divider" as const },
          {
            id: "contact-card",
            component: "Card" as const,
            child: "contact-card-content",
          },
          {
            id: "contact-card-content",
            component: "Column" as const,
            children: ["contact-email-row", "contact-chat-row", "contact-phone-row"],
            gap: 2,
          },
          {
            id: "contact-email-row",
            component: "Row" as const,
            children: ["contact-email-icon", "contact-email-text"],
            gap: 2,
            align: "center" as const,
          },
          {
            id: "contact-email-icon",
            component: "Icon" as const,
            name: "mail",
            size: 16,
          },
          {
            id: "contact-email-text",
            component: "Text" as const,
            text: "support@example.com",
            variant: "body" as const,
          },
          {
            id: "contact-chat-row",
            component: "Row" as const,
            children: ["contact-chat-icon", "contact-chat-text"],
            gap: 2,
            align: "center" as const,
          },
          {
            id: "contact-chat-icon",
            component: "Icon" as const,
            name: "message-circle",
            size: 16,
          },
          {
            id: "contact-chat-text",
            component: "Text" as const,
            text: "Live Chat",
            variant: "body" as const,
          },
          {
            id: "contact-phone-row",
            component: "Row" as const,
            children: ["contact-phone-icon", "contact-phone-text"],
            gap: 2,
            align: "center" as const,
          },
          {
            id: "contact-phone-icon",
            component: "Icon" as const,
            name: "phone",
            size: 16,
          },
          {
            id: "contact-phone-text",
            component: "Text" as const,
            text: "+1 (555) 123-4567",
            variant: "body" as const,
          },
        ],
      },
    },
  },
];

export async function GET() {
  return createA2UIStream(supportMessages);
}
