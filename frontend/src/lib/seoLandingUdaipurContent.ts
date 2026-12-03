import { ROUTES } from "./routes";
import { buildServiceDetailPath } from "./services";
import { buildFaqPageSchema, buildLocalBusinessSchema } from "./siteSeo";

export type SeoLandingSection = {
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
};

export type SeoLandingFaq = {
  question: string;
  answer: string;
};

export type SeoLandingPageContent = {
  path: string;
  testId: string;
  seo: {
    title: string;
    description: string;
    keywords: string;
    schemaServiceType: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtext: string;
  };
  sections: readonly SeoLandingSection[];
  faqs: readonly SeoLandingFaq[];
  cta: {
    title: string;
    subtext: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
};

export const WEBSITE_DEVELOPMENT_UDAPUR: SeoLandingPageContent = {
  path: ROUTES.websiteDevelopmentUdaipur,
  testId: "seo-landing-website-development-udaipur",
  seo: {
    title: "Website Development Company in Udaipur | Commiters",
    description:
      "Custom website development in Udaipur, Rajasthan—fast, SEO-ready marketing sites and web apps built by Commiters for startups and growing brands.",
    keywords:
      "website development Udaipur, web development company Udaipur, website design Udaipur, custom website Rajasthan, Commiters",
    schemaServiceType: "Website Development",
  },
  hero: {
    kicker: "Udaipur · Rajasthan",
    title: "A website for your Udaipur business that the team can update.",
    subtext:
      "We design and build company sites, product pages, and web applications for founders who need a clear public presence.",
  },
  sections: [
    {
      title: "What a Udaipur business gets",
      paragraphs: [
        "Commiters is based in Udaipur and builds custom sites for local and remote clients. The page is written around the offer, works on a phone, and can be found in search.",
      ],
      bullets: [
        "A layout that matches the brand",
        "A page that stays usable on a phone and for people using assistive tools",
        "A site the team can edit, or a simple published site",
        "A written sequence from the first conversation to launch",
      ],
    },
    {
      title: "What we deliver",
      paragraphs: [
        "From a company brochure site to a product page, we build the site, connect the enquiry form, and leave notes the team can use.",
      ],
      bullets: [
        "Company and brochure websites",
        "Product pages and enquiry forms",
        "A way for the team to update the words",
        "A connection to the customer list, forms, and follow-up",
      ],
    },
  ],
  faqs: [
    {
      question: "Do you only work with Udaipur clients?",
      answer:
        "We are based in Udaipur but partner with teams worldwide. Local clients can meet in person; remote engagements use the same delivery process.",
    },
    {
      question: "How long does a typical website project take?",
      answer:
        "Marketing sites often ship in 4–8 weeks depending on scope, content readiness, and integrations. We share a timeline after discovery.",
    },
    {
      question: "Can you migrate or rebuild an existing site?",
      answer:
        "Yes. We audit performance, SEO, and content, then rebuild on a modern stack with redirects and analytics preserved.",
    },
  ],
  cta: {
    title: "Plan your Udaipur website project",
    subtext: "Tell us about your goals—we'll reply with next steps and a realistic build plan.",
    primaryLabel: "Contact Commiters",
    primaryHref: ROUTES.contact,
    secondaryLabel: "View website development service",
    secondaryHref: buildServiceDetailPath("website-development"),
  },
};

export const WHATSAPP_AUTOMATION_UDAPUR: SeoLandingPageContent = {
  path: ROUTES.whatsappAutomationUdaipur,
  testId: "seo-landing-whatsapp-automation-udaipur",
  seo: {
    title: "WhatsApp Automation in Udaipur | Commiters",
    description:
      "WhatsApp Business automation in Udaipur—lead capture, notifications, CRM sync, and custom bots built by Commiters for Rajasthan businesses.",
    keywords:
      "WhatsApp automation Udaipur, WhatsApp Business API Udaipur, chatbot Udaipur, workflow automation Rajasthan, Commiters",
    schemaServiceType: "WhatsApp Automation",
  },
  hero: {
    kicker: "Udaipur · Automation",
    title: "WhatsApp replies that do not wait on a free person.",
    subtext:
      "We connect WhatsApp to the customer list, the website form, and the tools the team already uses, so a new enquiry gets a reply and less of the follow-up is typed by hand.",
  },
  sections: [
    {
      title: "Automation built for real operations",
      paragraphs: [
        "Whether you run a local service business or a product company in Udaipur, we design automations that match how your team actually works—not generic blast messages.",
      ],
      bullets: [
        "Lead routing from ads and website forms",
        "Template messages and opt-in compliant flows",
        "CRM and spreadsheet sync",
        "Human handoff when conversations need a person",
      ],
    },
    {
      title: "Integrations we commonly ship",
      paragraphs: [
        "We connect WhatsApp to the rest of the tools you already use, and we watch whether a message failed to send.",
      ],
      bullets: [
        "Meta WhatsApp Business Platform",
        "Google Sheets and Airtable",
        "Custom admin dashboards",
        "Payment and booking reminders",
      ],
    },
  ],
  faqs: [
    {
      question: "Do I need WhatsApp Business API?",
      answer:
        "For scalable automation and CRM integration, yes. We help you choose the right tier and set up verification with Meta or a BSP partner.",
    },
    {
      question: "Can you automate replies for my Udaipur storefront?",
      answer:
        "Yes—catalog inquiries, appointment booking, and FAQ bots are common. We scope flows around your hours, languages, and compliance needs.",
    },
    {
      question: "Is this separate from your web development work?",
      answer:
        "Automation often pairs with a website or internal tool. Commiters can deliver both from one roadmap.",
    },
  ],
  cta: {
    title: "Discuss WhatsApp automation in Udaipur",
    subtext: "Share your current process—we'll outline automations that save time without hurting customer trust.",
    primaryLabel: "Talk to our team",
    primaryHref: ROUTES.contact,
    secondaryLabel: "Explore automation tools service",
    secondaryHref: buildServiceDetailPath("automation-tools"),
  },
};

export function seoLandingServiceSchema(content: SeoLandingPageContent, origin: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: content.seo.schemaServiceType,
    description: content.seo.description,
    provider: {
      "@type": "Organization",
      name: "Commiters",
      url: origin,
    },
    areaServed: {
      "@type": "City",
      name: "Udaipur",
      containedInPlace: {
        "@type": "State",
        name: "Rajasthan",
      },
    },
    url: `${origin}${content.path}`,
  };
}

export function seoLandingStructuredData(
  content: SeoLandingPageContent,
  origin: string,
): Record<string, unknown>[] {
  return [seoLandingServiceSchema(content, origin), buildLocalBusinessSchema(), buildFaqPageSchema(content.faqs)];
}
