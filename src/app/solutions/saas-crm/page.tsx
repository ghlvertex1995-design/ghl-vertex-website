import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
  getWebPageSchema,
} from "@/components/seo/schema";
import {
  Breadcrumbs,
  ServiceHero,
  DirectAnswer,
  FaqAccordion,
} from "@/components/services";
import styles from "./saas-crm.module.css";

export const metadata: Metadata = {
  title: {
    absolute: "SaaS CRM Setup & Launch Services | GHLVertex",
  },
  description:
    "Launch your branded SaaS CRM with GHLVertex. Get GoHighLevel SaaS mode setup, subscription configuration, CRM automation, and client onboarding support.",
  alternates: {
    canonical: "/solutions/saas-crm/",
  },
  openGraph: {
    title: "SaaS CRM Setup & Launch Services | GHLVertex",
    description:
      "Launch your branded SaaS CRM with GHLVertex. Get GoHighLevel SaaS mode setup, subscription configuration, CRM automation, and client onboarding support.",
    url: `${siteConfig.url}/solutions/saas-crm/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SaaS CRM Setup & Launch Services | GHLVertex",
    description:
      "Launch your branded SaaS CRM with GHLVertex. Get GoHighLevel SaaS mode setup, subscription configuration, CRM automation, and client onboarding support.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/#services" },
  { label: "SaaS CRM Setup Services", href: "/solutions/saas-crm/" },
];

const faqs = [
  {
    question: "What is a SaaS CRM?",
    answer:
      "A SaaS CRM (Software as a Service Customer Relationship Management) is a cloud-based platform delivered through a recurring subscription model. Users access contact management, sales pipelines, multi-channel messaging, and scheduling calendars online via web or mobile portals without installing local infrastructure or managing database servers.",
  },
  {
    question: "What is GoHighLevel SaaS mode?",
    answer:
      "GoHighLevel SaaS mode is a specialized platform capability available on HighLevel's Agency Pro ($497/month) plan. It allows marketing agencies and entrepreneurs to turn the GoHighLevel platform into their own proprietary-branded software offering, complete with automated customer signups, customized pricing tiers, automated Stripe billing, and instant sub-account provisioning.",
  },
  {
    question: "Can I launch my own branded CRM business using GoHighLevel?",
    answer:
      "Yes. Using GoHighLevel SaaS mode, you can connect your own custom domain (e.g., app.yourbrand.com), upload your logo and brand colors, package pre-configured CRM workflows (snapshots) tailored to your industry, and bill customers monthly or annually under your own brand identity.",
  },
  {
    question: "What HighLevel plan is required for SaaS mode?",
    answer:
      "GoHighLevel requires the Agency Pro subscription tier (currently priced at $497 per month or equivalent annual prepaid plans) to unlock the automated SaaS Configurator, Stripe SaaS billing integration, and usage rebilling features. The Starter ($97/mo) and Standard Agency ($297/mo) tiers do not support automated SaaS mode.",
  },
  {
    question: "How much does SaaS CRM setup cost with GHLVertex?",
    answer:
      "GHLVertex implementation engagements typically range from $2,500 to $7,500 depending on snapshot complexity, number of subscription plans, custom onboarding flows, and integration requirements. Ongoing costs include your HighLevel Agency Pro subscription ($497/mo), Stripe processing fees (typically 2.9% + 30¢ per transaction), and communication usage (telephony and email).",
  },
  {
    question: "How long does a full SaaS CRM implementation take?",
    answer:
      "A complete SaaS CRM setup typically requires 2 to 4 weeks. This covers business requirements discovery, Stripe payment lock, custom domain DNS configuration, SaaS configurator pricing tiers, industry snapshot development, onboarding automation, and end-to-end sandbox purchase testing.",
  },
  {
    question: "Can GHLVertex configure my SaaS subscription plans and feature gating?",
    answer:
      "Yes. We configure your SaaS Configurator with distinct subscription tiers (such as Starter, Growth, and Scale), mapping specific feature permissions, user limits, calendar allowances, and automation access to each tier to encourage customer upgrades.",
  },
  {
    question: "Can customer accounts be created and provisioned automatically?",
    answer:
      "Yes. When configured properly, a customer's successful checkout via your Stripe-integrated pricing page triggers automated sub-account creation, deploys your master snapshot, creates user login credentials, and dispatches a personalized welcome onboarding sequence without manual intervention.",
  },
  {
    question: "Can I use my own brand and custom domain?",
    answer:
      "Yes. Your customers access the CRM through your custom domain (such as app.yourcompany.com) with your logo, favicon, and brand color palette. System emails and notification cadences are dispatched through your custom email domain with verified SPF, DKIM, and DMARC records.",
  },
  {
    question: "How are SaaS subscription payments and failed charges managed?",
    answer:
      "Subscriptions are processed through your connected Stripe account. We configure automated dunning sequences that detect failed charges (Stripe invoice.payment_failed webhooks), dispatch immediate SMS and email alerts with self-serve card update links, and apply temporary account locks if payment is not resolved within your defined grace period.",
  },
  {
    question: "What is SaaS rebilling and how does it work?",
    answer:
      "SaaS rebilling allows you to mark up the raw costs of telephony (phone numbers, minutes, SMS) and LC Email sending. When your customers send text messages or make calls, HighLevel charges your agency account at wholesale cost and automatically charges your customer's credit card at your configured retail markup rate, creating an additional margin stream.",
  },
  {
    question: "What are GoHighLevel snapshots and how do they benefit my SaaS?",
    answer:
      "Snapshots are reusable system templates containing pre-built sales pipelines, appointment calendars, automated workflows, custom fields, tags, email templates, and landing pages. When a new customer signs up, your vertical snapshot is instantly loaded into their account, giving them an industry-ready system on day one.",
  },
  {
    question: "Can AI capabilities be added to my SaaS CRM offering?",
    answer:
      "Yes. You can offer native HighLevel Conversation AI bots for 24/7 webchat and SMS appointment booking, or integrate custom AI agents and retrieval pipelines via API. AI usage can be billed as an included tier feature or marked up via usage rebilling.",
  },
  {
    question: "Does GHLVertex provide ongoing technical support for my SaaS customers?",
    answer:
      "Yes. Through our GoHighLevel White Label Support services, we offer agency fulfillment, backend troubleshooting, and sub-account technical assistance delivered seamlessly under your brand name so you can focus on sales and marketing.",
  },
];

export default function SaasCrmPage() {
  const currentUrl = "/solutions/saas-crm/";
  const pageSchema = getWebPageSchema({
    title: "SaaS CRM Setup & Launch Services | GHLVertex",
    description: metadata.description as string,
    url: currentUrl,
  });
  const serviceSchema = getServiceSchema({
    name: "SaaS CRM Setup & Launch Services",
    description: metadata.description as string,
    url: currentUrl,
    serviceType: "GoHighLevel SaaS Mode Setup & CRM Implementation",
  });
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbs);
  const faqSchema = getFaqSchema(faqs);

  return (
    <div className={styles.pageWrapper}>
      <JsonLd data={pageSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <Breadcrumbs items={breadcrumbs} />

      {/* ====================================================================
          01. HERO SECTION
          ==================================================================== */}
      <ServiceHero
        eyebrow="GoHighLevel SaaS Mode Setup & CRM Implementation"
        h1="Launch Your Own Branded SaaS CRM Business"
        description="Build a branded CRM offering around your target customers and business requirements. GHLVertex helps marketing agencies, consultants, and entrepreneurs configure GoHighLevel-based SaaS CRM solutions, including subscription plans, white-label branding, automated client onboarding, and business operations."
        primaryCtaText="Book a SaaS CRM Launch Consultation"
        primaryCtaHref={siteConfig.links.calendly}
        secondaryCtaText="Explore SaaS CRM Solutions"
        secondaryCtaHref="#saas-capabilities"
        targetAudience="Marketing Agencies, SaaS Entrepreneurs, Consultants & GHL Account Owners"
        outcomeText="Turnkey White-Label Software Platform with Automated Customer Provisioning"
        diagramTitle="GoHighLevel SaaS Architecture & Provisioning Lifecycle"
        flowSteps={[
          {
            label: "Target Niche & Tier Strategy",
            sublabel: "Starter, Growth & Scale Pricing Plans",
          },
          {
            label: "White-Label Branding & DNS",
            sublabel: "Custom Domain, SSL, Portal & Email Records",
          },
          {
            label: "Stripe & SaaS Configurator",
            sublabel: "Automated Checkout, Webhooks & Currency Lock",
          },
          {
            label: "Instant Sub-Account Provisioning",
            sublabel: "Automated Snapshot Deploy & User Credentials",
          },
          {
            label: "Automated Onboarding & Rebilling",
            sublabel: "Milestone Cadences & Telephony/AI Markups",
          },
        ]}
        highlights={[
          "Zero Per-Seat Software Penalties",
          "Automated Sub-Account Provisioning",
          "Integrated Stripe Recurring Billing",
          "Industry-Specific Snapshot Architecture",
        ]}
      />

      {/* ====================================================================
          02. DIRECT ANSWER / GEO / AEO
          ==================================================================== */}
      <section className={styles.section} id="saas-definition">
        <div className="container">
          <DirectAnswer
            question="What is a SaaS CRM solution?"
            answer="A SaaS CRM solution is a cloud-hosted customer relationship management platform delivered through a recurring subscription model. Rather than developing software from scratch, businesses can launch a branded SaaS CRM by configuring GoHighLevel SaaS mode—enabling automated customer account provisioning, custom pricing plans, integrated payment processing, and white-label branding. SaaS CRM implementation services engineer this entire technical ecosystem to ensure seamless client onboarding and reliable billing operations."
            keyTakeaways={[
              "Enables agencies and entrepreneurs to offer branded CRM software under their own domain and logo.",
              "Automates the entire customer journey from Stripe checkout to instant sub-account provisioning.",
              "Provides recurring subscription revenue without the multi-hundred-thousand-dollar overhead of custom software engineering.",
              "Includes feature gating, master industry snapshots, and usage-based rebilling for telephony, email, and AI.",
            ]}
          />

          <div className={styles.exampleCard}>
            <h3 className={styles.exampleTitle}>
              Real-World Agency Example: Verticalized Dental Practice CRM
            </h3>
            <p className={styles.exampleText}>
              A digital marketing agency serving dental practices configured GoHighLevel SaaS mode into a branded platform called &ldquo;PracticePulse CRM.&rdquo; Instead of selling one-off marketing retainers, the agency created three recurring subscription plans ($197/mo, $397/mo, and $697/mo). When a dentist purchases a plan online, the system automatically creates an isolated sub-account, loads an industry snapshot with pre-built patient recall pipelines, appointment booking calendars, and 90-day hygiene reactivation workflows, and delivers personalized login credentials—fully hands-free.
            </p>
          </div>

          <div className={styles.distinctionGrid}>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>Platform</span>
              <h4 className={styles.distinctionTitle}>SaaS CRM Software</h4>
              <p className={styles.distinctionDesc}>
                Cloud-hosted CRM software accessed via browser or app on a subscription basis, eliminating on-premises servers.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>Internal RevOps</span>
              <h4 className={styles.distinctionTitle}>CRM for SaaS Companies</h4>
              <p className={styles.distinctionDesc}>
                Internal sales and customer success systems built to track product telemetry, trials, PQLs, and expansion pipelines.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>Business Model</span>
              <h4 className={styles.distinctionTitle}>White-Label SaaS Business</h4>
              <p className={styles.distinctionDesc}>
                Reselling an underlying software platform (like HighLevel) re-branded with your identity and packaged for your niche.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>Implementation</span>
              <h4 className={styles.distinctionTitle}>SaaS Setup Services</h4>
              <p className={styles.distinctionDesc}>
                Professional technical architecture, Stripe integration, snapshot design, and automated onboarding engineering by GHLVertex.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          03. WHO THIS SOLUTION IS FOR
          ==================================================================== */}
      <section className={`${styles.section} ${styles.sectionAlt}`} id="target-audience">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Audience Profiles</span>
            <h2 className={styles.heading}>Who Can Benefit From a SaaS CRM Business?</h2>
            <p className={styles.subtitle}>
              GoHighLevel SaaS mode offers scalable recurring revenue opportunities across agency models, entrepreneurial ventures, and consulting practices.
            </p>
          </div>

          <div className={styles.audienceGrid}>
            <div className={styles.audienceCard}>
              <div>
                <div className={styles.audienceIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 className={styles.audienceTitle}>Marketing Agencies</h3>
                <p className={styles.audienceText}>
                  Transition from unstable, churn-prone client retainers to high-margin recurring software revenue. Bundle your marketing services directly inside a branded CRM that clients use every day to manage their leads and sales.
                </p>
              </div>
              <span className={styles.audienceTag}>Agency Revenue Transformation</span>
            </div>

            <div className={styles.audienceCard}>
              <div>
                <div className={styles.audienceIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <h3 className={styles.audienceTitle}>SaaS Entrepreneurs</h3>
                <p className={styles.audienceText}>
                  Validate a vertical software product in healthcare, legal, real estate, or home services without hiring a team of frontend and backend engineers. Launch within weeks on proven enterprise infrastructure.
                </p>
              </div>
              <span className={styles.audienceTag}>Rapid Market Validation</span>
            </div>

            <div className={styles.audienceCard}>
              <div>
                <div className={styles.audienceIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </div>
                <h3 className={styles.audienceTitle}>Business Consultants</h3>
                <p className={styles.audienceText}>
                  Standardize client delivery by providing your proprietary operating frameworks, SOPs, sales cadences, and reporting dashboards directly pre-loaded inside your client&rsquo;s CRM environment.
                </p>
              </div>
              <span className={styles.audienceTag}>Turnkey Client Delivery</span>
            </div>

            <div className={styles.audienceCard}>
              <div>
                <div className={styles.audienceIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
                <h3 className={styles.audienceTitle}>CRM Resellers & Affiliates</h3>
                <p className={styles.audienceText}>
                  Monetize existing audience trust by distributing white-labeled software with tailored feature tiers, specialized industry automations, and ongoing monthly subscription billing under your own brand.
                </p>
              </div>
              <span className={styles.audienceTag}>Audience Monetization</span>
            </div>

            <div className={styles.audienceCard}>
              <div>
                <div className={styles.audienceIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <h3 className={styles.audienceTitle}>Existing HighLevel Agencies</h3>
                <p className={styles.audienceText}>
                  Upgrade from manual sub-account creation and disorganized customer billing to HighLevel&rsquo;s automated SaaS mode. Eliminate manual onboarding bottlenecks and capture automated rebilling profits.
                </p>
              </div>
              <span className={styles.audienceTag}>Operational Scalability</span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          04. GOHIGHLEVEL SAAS MODE
          ==================================================================== */}
      <section className={styles.section} id="saas-mode-explained">
        <div className="container">
          <div className={styles.saasModeContainer}>
            <div>
              <span className={styles.eyebrow}>Platform Engine</span>
              <h2 className={styles.heading}>What Is GoHighLevel SaaS Mode?</h2>
              <p className={styles.subtitle}>
                GoHighLevel SaaS mode transforms an Agency Pro account into an autonomous software distribution platform. Rather than manually creating sub-accounts, setting up permissions, and invoicing clients via one-off links, the SaaS engine automates the entire software customer lifecycle.
              </p>

              <ul className={styles.specList}>
                <li className={styles.specItem}>
                  <span className={styles.specIcon}>✓</span>
                  <div>
                    <span className={styles.specTitle}>SaaS Configurator: </span>
                    <span className={styles.specDesc}>
                      Define custom subscription tiers (e.g., Starter, Professional, Enterprise) with granular feature gating, contact limits, and user seats.
                    </span>
                  </div>
                </li>
                <li className={styles.specItem}>
                  <span className={styles.specIcon}>✓</span>
                  <div>
                    <span className={styles.specTitle}>Automated Provisioning: </span>
                    <span className={styles.specDesc}>
                      Instantly generate sub-accounts upon verified Stripe checkout, attaching pre-configured industry snapshots without manual intervention.
                    </span>
                  </div>
                </li>
                <li className={styles.specItem}>
                  <span className={styles.specIcon}>✓</span>
                  <div>
                    <span className={styles.specTitle}>Integrated Usage Rebilling: </span>
                    <span className={styles.specDesc}>
                      Automatically bill clients for telephony (Twilio), LC Email sending, and Conversation AI tokens with customized profit markup multipliers.
                    </span>
                  </div>
                </li>
                <li className={styles.specItem}>
                  <span className={styles.specIcon}>✓</span>
                  <div>
                    <span className={styles.specTitle}>White-Label Client Experience: </span>
                    <span className={styles.specDesc}>
                      Clients access the CRM through your custom domain (app.yourbrand.com) with your brand colors, logos, and custom CSS styling.
                    </span>
                  </div>
                </li>
              </ul>

              <div className={styles.calloutBox}>
                <h4 className={styles.calloutTitle}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  Platform Tier Requirement
                </h4>
                <p className={styles.calloutText}>
                  SaaS mode requires the official <strong>GoHighLevel Agency Pro plan ($497/month)</strong>. Lower tiers ($97/mo and $297/mo) allow sub-account management but lack the automated SaaS Configurator, Stripe integration, and automatic sub-account provisioning engines. GHLVertex configures your Agency Pro infrastructure cleanly.
                </p>
              </div>
            </div>

            <div>
              <div className={styles.distinctionCard} style={{ background: "#f8fafc", padding: "2rem" }}>
                <h4 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem", color: "#0f172a" }}>
                  Platform Reality & Infrastructure Boundaries
                </h4>
                <p style={{ fontSize: "0.925rem", lineHeight: 1.65, color: "#475569", marginBottom: "1.25rem" }}>
                  It is important to understand what SaaS mode is and what it is not:
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem", fontSize: "0.875rem" }}>
                  <div style={{ padding: "0.85rem", background: "#ffffff", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <strong style={{ color: "#0148a3" }}>Multi-Tenant Architecture: </strong>
                    Your software is hosted on HighLevel&rsquo;s enterprise Google Cloud infrastructure. You do not maintain servers, database backups, or API up-time.
                  </div>
                  <div style={{ padding: "0.85rem", background: "#ffffff", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <strong style={{ color: "#0148a3" }}>Proprietary Code Ownership: </strong>
                    You own your brand, customer data, domain reputation, pricing models, and snapshot automations. You do not own the underlying proprietary HighLevel codebase.
                  </div>
                  <div style={{ padding: "0.85rem", background: "#ffffff", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
                    <strong style={{ color: "#0148a3" }}>Operational Accountability: </strong>
                    Software does not market itself. Launching a SaaS CRM requires proactive customer acquisition, onboarding support, and churn prevention.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          05. COMPLETE SAAS CRM IMPLEMENTATION SOLUTIONS (9 CAPABILITIES)
          ==================================================================== */}
      <section className={styles.section} id="saas-capabilities">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Implementation Scope</span>
            <h2 className={styles.heading}>SaaS CRM Setup Services for Your Business</h2>
            <p className={styles.subtitle}>
              From domain DNS records and Stripe checkout funnels to industry snapshots and automated onboarding cadences, we engineer your complete SaaS CRM operating system.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <div className={styles.serviceNumber}>CAPABILITY 01</div>
                <h3 className={styles.serviceCardTitle}>GoHighLevel SaaS Mode Setup</h3>
                <p className={styles.serviceCardText}>
                  Complete activation and architectural configuration of the HighLevel Agency Pro SaaS engine, ensuring all global settings align with your business goals.
                </p>
              </div>
              <ul className={styles.deliverablesList}>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Agency Pro SaaS Configurator activation
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Automated sub-account provisioning rules
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Global agency permission boundaries
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Twilio and Mailgun / LC Email integration
                </li>
              </ul>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <div className={styles.serviceNumber}>CAPABILITY 02</div>
                <h3 className={styles.serviceCardTitle}>White-Label CRM Branding</h3>
                <p className={styles.serviceCardText}>
                  Turn HighLevel into a custom-branded software environment matching your typography, color palette, custom login domain, and app favicon.
                </p>
              </div>
              <ul className={styles.deliverablesList}>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Custom CNAME login domain (app.yourbrand.com)
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  High-resolution logo & favicon deployment
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Custom CSS styling for branded login portal
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Branded web app & mobile app configuration
                </li>
              </ul>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <div className={styles.serviceNumber}>CAPABILITY 03</div>
                <h3 className={styles.serviceCardTitle}>SaaS Plan & Subscription Config</h3>
                <p className={styles.serviceCardText}>
                  Design and configure clear subscription tiers with strategic feature gating, user limits, and pricing structures optimized for your target audience.
                </p>
              </div>
              <ul className={styles.deliverablesList}>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Multi-tier pricing architecture (Starter, Pro, Scale)
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Granular feature gating & permission locks
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Monthly vs annual billing discount setup
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Optional 14-day free trial gating rules
                </li>
              </ul>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <div className={styles.serviceNumber}>CAPABILITY 04</div>
                <h3 className={styles.serviceCardTitle}>Payment & Billing Integration</h3>
                <p className={styles.serviceCardText}>
                  Connect verified Stripe payment processing, establish permanent billing currency, and configure subscription management workflows.
                </p>
              </div>
              <ul className={styles.deliverablesList}>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Direct Stripe Connect or API integration
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Irreversible currency lock verification
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  High-converting SaaS pricing checkout funnels
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Automated customer receipt & invoice generation
                </li>
              </ul>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <div className={styles.serviceNumber}>CAPABILITY 05</div>
                <h3 className={styles.serviceCardTitle}>Client Account Provisioning</h3>
                <p className={styles.serviceCardText}>
                  Automate the instant creation of isolated client sub-accounts the moment a customer completes payment on your pricing page.
                </p>
              </div>
              <ul className={styles.deliverablesList}>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Zero-touch sub-account provisioning triggers
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Automated user creation & role assignment
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Secure temporary password generation & dispatch
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Duplicate account prevention safeguards
                </li>
              </ul>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <div className={styles.serviceNumber}>CAPABILITY 06</div>
                <h3 className={styles.serviceCardTitle}>SaaS Client Onboarding Automation</h3>
                <p className={styles.serviceCardText}>
                  Deliver a world-class customer first-run experience with automated welcome sequences, interactive checklists, and milestone tracking.
                </p>
              </div>
              <ul className={styles.deliverablesList}>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Instant welcome email & SMS confirmation cadences
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Interactive customer setup checklist in-portal
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Guided video tour & knowledge base links
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Automated kick-off call booking workflows
                </li>
              </ul>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <div className={styles.serviceNumber}>CAPABILITY 07</div>
                <h3 className={styles.serviceCardTitle}>CRM Snapshot Implementation</h3>
                <p className={styles.serviceCardText}>
                  Develop and deploy turnkey industry snapshots loaded with tailored pipelines, custom fields, calendars, forms, and workflows.
                </p>
              </div>
              <ul className={styles.deliverablesList}>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Industry-specific sales & booking pipelines
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Standardized custom fields, values & tags
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Pre-built appointment scheduling calendars
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Turnkey email/SMS marketing campaign templates
                </li>
              </ul>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <div className={styles.serviceNumber}>CAPABILITY 08</div>
                <h3 className={styles.serviceCardTitle}>SaaS CRM Workflow Automation</h3>
                <p className={styles.serviceCardText}>
                  Automate the operational backend of your software company, including failed payment recovery, dunning alerts, and churn prevention.
                </p>
              </div>
              <ul className={styles.deliverablesList}>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Failed payment dunning cadences (SMS/Email)
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Past-due account locking & grace period rules
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Inactivity flags & churn prevention alerts
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Internal agency Slack notifications for signups
                </li>
              </ul>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <div className={styles.serviceNumber}>CAPABILITY 09</div>
                <h3 className={styles.serviceCardTitle}>Launch Testing & Handoff</h3>
                <p className={styles.serviceCardText}>
                  Rigorous sandbox purchase validation, role permission checks, and complete video documentation before opening your doors to paying users.
                </p>
              </div>
              <ul className={styles.deliverablesList}>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  End-to-end sandbox Stripe checkout tests
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Provisioning and snapshot loading audit
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  Comprehensive video documentation and SOPs
                </li>
                <li className={styles.deliverableItem}>
                  <span className={styles.deliverableDot}></span>
                  30-day post-launch technical support window
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          06. HOW A SAAS CRM BUSINESS WORKS (ARCHITECTURE)
          ==================================================================== */}
      <section className={`${styles.section} ${styles.sectionAlt}`} id="saas-architecture">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Business Architecture</span>
            <h2 className={styles.heading}>How a GoHighLevel-Based SaaS CRM Business Works</h2>
            <p className={styles.subtitle}>
              An automated, event-driven technical workflow connecting user acquisition directly to instant sub-account provisioning, ongoing rebilling, and client retention.
            </p>
          </div>

          <div className={styles.archDiagramWrap}>
            <div className={styles.archGrid}>
              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Stage 01</span>
                <h4 className={styles.archStepTitle}>Customer Selects Plan</h4>
                <p className={styles.archStepDesc}>
                  Visitor reviews your branded pricing page, selects their subscription tier (e.g. Pro @ $297/mo), and enters company and billing details.
                </p>
                <div className={styles.archStepTech}>Branded Checkout Funnel • HighLevel Order Form</div>
              </div>

              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Stage 02</span>
                <h4 className={styles.archStepTitle}>Stripe Verification</h4>
                <p className={styles.archStepDesc}>
                  Stripe processes the recurring subscription transaction, establishes recurring billing schedule, and emits a verified customer payment event.
                </p>
                <div className={styles.archStepTech}>Stripe API • customer.subscription.created • Webhook</div>
              </div>

              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Stage 03</span>
                <h4 className={styles.archStepTitle}>Sub-Account Provisioning</h4>
                <p className={styles.archStepDesc}>
                  HighLevel SaaS Configurator verifies payment event and autonomously provisions a fresh, isolated sub-account under your agency umbrella.
                </p>
                <div className={styles.archStepTech}>GHL SaaS Configurator • Sub-Account Isolation</div>
              </div>

              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Stage 04</span>
                <h4 className={styles.archStepTitle}>Snapshot Auto-Deployment</h4>
                <p className={styles.archStepDesc}>
                  Your master industry snapshot is automatically injected, instantly loading pre-built sales pipelines, calendars, custom fields, and email sequences.
                </p>
                <div className={styles.archStepTech}>Industry Snapshot • Automated Asset Injection</div>
              </div>

              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Stage 05</span>
                <h4 className={styles.archStepTitle}>Credential Generation</h4>
                <p className={styles.archStepDesc}>
                  The system creates primary user credentials with scoped role permissions matching their purchased tier and dispatches a welcome notification.
                </p>
                <div className={styles.archStepTech}>GHL User Engine • Password Encryption • Welcome Email</div>
              </div>

              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Stage 06</span>
                <h4 className={styles.archStepTitle}>Onboarding Activation</h4>
                <p className={styles.archStepDesc}>
                  User logs in via your custom domain (app.yourbrand.com), following a guided setup checklist and milestone video walkthrough.
                </p>
                <div className={styles.archStepTech}>Custom Domain CNAME • In-Portal Setup Checklist</div>
              </div>

              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Stage 07</span>
                <h4 className={styles.archStepTitle}>Usage Rebilling Engine</h4>
                <p className={styles.archStepDesc}>
                  As the client sends SMS, makes phone calls, or runs AI workflows, usage charges are billed with your configured markup multiplier.
                </p>
                <div className={styles.archStepTech}>Twilio / LC Phone / Conversation AI • Auto-Rebilling</div>
              </div>

              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Stage 08</span>
                <h4 className={styles.archStepTitle}>Retention & Support</h4>
                <p className={styles.archStepDesc}>
                  Workflows monitor login frequency. Inactive accounts trigger automated re-engagement cadences or alert your team for proactive outreach.
                </p>
                <div className={styles.archStepTech}>Health Scoring • Churn Prevention • White-Label Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          07. WHITE-LABEL BRANDING
          ==================================================================== */}
      <section className={styles.section} id="whitelabel-branding">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Brand Control</span>
            <h2 className={styles.heading}>Build a Branded CRM Experience for Your Customers</h2>
            <p className={styles.subtitle}>
              Deliver a seamless, professional software interface where your agency&rsquo;s identity is front and center across desktop, mobile, and customer communications.
            </p>
          </div>

          <div className={styles.distinctionGrid} style={{ marginBottom: "2rem" }}>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Custom Login Domain</h4>
              <p className={styles.distinctionDesc}>
                Point a dedicated CNAME (e.g., <code>app.youragency.com</code>) with automated SSL encryption so clients never see generic HighLevel URLs.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Visual Identity</h4>
              <p className={styles.distinctionDesc}>
                Upload your primary logos, dark/light mode variations, custom favicons, and company color codes across all navigation elements.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Email Sending Reputation</h4>
              <p className={styles.distinctionDesc}>
                Configure dedicated Mailgun or LC Email sending domains with strict SPF, DKIM, and DMARC verification to protect inbox deliverability.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Mobile & Web Apps</h4>
              <p className={styles.distinctionDesc}>
                Provide progressive web app (PWA) installation or optional custom-branded iOS and Android mobile app configurations through HighLevel.
              </p>
            </div>
          </div>

          <div className={styles.calloutBox} style={{ background: "#f8fafc", borderColor: "#cbd5e1" }}>
            <h4 className={styles.calloutTitle} style={{ color: "#334155" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              Transparency on Platform Branding Boundaries
            </h4>
            <p className={styles.calloutText} style={{ color: "#475569" }}>
              While GoHighLevel offers extensive white-labeling, certain external touchpoints (such as third-party Stripe payment receipt headers, Apple App Store developer listings for mobile apps, or native Google OAuth consent screens) may require careful configuration or display external provider attributes. GHLVertex configures all available white-label levers to ensure maximum brand consistency.
            </p>
          </div>
        </div>
      </section>

      {/* ====================================================================
          08. SAAS SUBSCRIPTION PLANS CONFIGURATOR
          ==================================================================== */}
      <section className={`${styles.section} ${styles.sectionAlt}`} id="saas-plans">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Pricing Strategy</span>
            <h2 className={styles.heading}>Configure SaaS Subscription Plans Around Your Business Model</h2>
            <p className={styles.subtitle}>
              Structure your subscription tiers to align with your market&rsquo;s willingness to pay, creating clear upgrade incentives as client operations expand.
            </p>
          </div>

          <div className={styles.pricingTiersGrid}>
            <div className={styles.pricingTierCard}>
              <div className={styles.tierName}>Starter Plan</div>
              <p className={styles.tierDesc}>
                Designed for solo practitioners or small businesses seeking core lead capture, pipeline tracking, and scheduling.
              </p>
              <div className={styles.tierPriceExample}>$97 – $197</div>
              <div className={styles.tierPriceSub}>Illustrative Market Pricing</div>
              <ul className={styles.tierFeatureList}>
                <li className={styles.tierFeatureItem}>✓ 1 User Seat & 1 Calendar</li>
                <li className={styles.tierFeatureItem}>✓ Core Contact Management & Pipelines</li>
                <li className={styles.tierFeatureItem}>✓ Two-Way SMS & Email Messaging</li>
                <li className={styles.tierFeatureItem}>✓ Basic Appointment Reminders</li>
                <li className={styles.tierFeatureItem}>✗ Advanced Marketing Workflows</li>
                <li className={styles.tierFeatureItem}>✗ AI Booking & Content Engine</li>
              </ul>
            </div>

            <div className={`${styles.pricingTierCard} ${styles.pricingTierCardFeatured}`}>
              <div className={styles.popularBadge}>Most Popular Tier</div>
              <div className={styles.tierName}>Growth Plan</div>
              <p className={styles.tierDesc}>
                Built for growing service businesses requiring multi-user access, advanced automations, and review generation.
              </p>
              <div className={styles.tierPriceExample}>$297 – $497</div>
              <div className={styles.tierPriceSub}>Illustrative Market Pricing</div>
              <ul className={styles.tierFeatureList}>
                <li className={styles.tierFeatureItem}>✓ Up to 5 User Seats & Unlimited Calendars</li>
                <li className={styles.tierFeatureItem}>✓ Full Multi-Channel Pipelines & Forms</li>
                <li className={styles.tierFeatureItem}>✓ Automated Review & Reputation Sequences</li>
                <li className={styles.tierFeatureItem}>✓ Multi-Step Nurture Workflows</li>
                <li className={styles.tierFeatureItem}>✓ Drag-and-Drop Funnels & Websites</li>
                <li className={styles.tierFeatureItem}>✓ Standard Telephony Rebilling Included</li>
              </ul>
            </div>

            <div className={styles.pricingTierCard}>
              <div className={styles.tierName}>Scale / Enterprise</div>
              <p className={styles.tierDesc}>
                Engineered for established operations demanding unlimited team seats, conversation AI, and custom integrations.
              </p>
              <div className={styles.tierPriceExample}>$697 – $997+</div>
              <div className={styles.tierPriceSub}>Illustrative Market Pricing</div>
              <ul className={styles.tierFeatureList}>
                <li className={styles.tierFeatureItem}>✓ Unlimited Team Users & Pipelines</li>
                <li className={styles.tierFeatureItem}>✓ Full Native Conversation AI Bots</li>
                <li className={styles.tierFeatureItem}>✓ Custom Webhooks & API Connectors</li>
                <li className={styles.tierFeatureItem}>✓ Advanced Financial & Attribution Reports</li>
                <li className={styles.tierFeatureItem}>✓ Priority SLA Onboarding & VIP Support</li>
                <li className={styles.tierFeatureItem}>✓ Custom Snapshot Expansion Updates</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          09. BILLING, PAYMENTS, AND REBILLING
          ==================================================================== */}
      <section className={styles.section} id="saas-billing">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Revenue Operations</span>
            <h2 className={styles.heading}>SaaS Billing, Payment Integration, and Rebilling Configuration</h2>
            <p className={styles.subtitle}>
              Configure robust financial infrastructure to collect subscription payments, recover failed charges, and generate high-margin usage rebilling profits.
            </p>
          </div>

          <div className={styles.distinctionGrid}>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>Payments</span>
              <h4 className={styles.distinctionTitle}>Stripe Connection & Currency Lock</h4>
              <p className={styles.distinctionDesc}>
                Connect your business Stripe account. HighLevel permanently locks your SaaS currency upon the first active transaction, requiring strict verification before publishing live checkouts.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>Recovery</span>
              <h4 className={styles.distinctionTitle}>Automated Dunning & Invoicing</h4>
              <p className={styles.distinctionDesc}>
                When a recurring renewal fails, automated workflows immediately dispatch SMS and email payment update requests, applying structured grace periods before restricting account access.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>Profit Engine</span>
              <h4 className={styles.distinctionTitle}>Telephony & Email Rebilling</h4>
              <p className={styles.distinctionDesc}>
                Mark up Twilio phone numbers, calling minutes, and SMS segments by 1.5x to 3x wholesale cost. Clients are automatically rebilled through HighLevel, generating hands-off monthly profit.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>AI Monetization</span>
              <h4 className={styles.distinctionTitle}>Conversation AI Rebilling</h4>
              <p className={styles.distinctionDesc}>
                Configure token markups on HighLevel&rsquo;s Conversation AI webchat and SMS bots, allowing clients to deploy intelligent automated assistants while covering your compute margins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          10. CLIENT ONBOARDING AND ACCOUNT PROVISIONING
          ==================================================================== */}
      <section className={`${styles.section} ${styles.sectionAlt}`} id="client-onboarding">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>First-Run Experience</span>
            <h2 className={styles.heading}>Automate SaaS Customer Onboarding and Account Provisioning</h2>
            <p className={styles.subtitle}>
              Turn customer signup momentum into fast product adoption with automated provisioning and frictionless onboarding cadences.
            </p>
          </div>

          <div className={styles.archDiagramWrap}>
            <div className={styles.archGrid} style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Step 1</span>
                <h4 className={styles.archStepTitle}>Verified Checkout</h4>
                <p className={styles.archStepDesc}>
                  Customer submits credit card on your branded pricing funnel. Stripe creates the subscription and emits an authorized payment event.
                </p>
              </div>
              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Step 2</span>
                <h4 className={styles.archStepTitle}>Sub-Account Created</h4>
                <p className={styles.archStepDesc}>
                  HighLevel provisions an isolated sub-account with business name, address, and primary admin user role.
                </p>
              </div>
              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Step 3</span>
                <h4 className={styles.archStepTitle}>Snapshot Auto-Loaded</h4>
                <p className={styles.archStepDesc}>
                  Your vertical industry snapshot injects pre-configured pipelines, forms, calendars, and automation cadences into the account.
                </p>
              </div>
              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Step 4</span>
                <h4 className={styles.archStepTitle}>Welcome & Credentials Sent</h4>
                <p className={styles.archStepDesc}>
                  System dispatches a branded welcome email and SMS containing login URL (app.yourbrand.com) and temporary access credentials.
                </p>
              </div>
              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Step 5</span>
                <h4 className={styles.archStepTitle}>In-Portal Setup Checklist</h4>
                <p className={styles.archStepDesc}>
                  Client logs in and follows a step-by-step checklist to connect their Google Business Profile, phone number, and Stripe account.
                </p>
              </div>
              <div className={styles.archStep}>
                <span className={styles.archStepNum}>Step 6</span>
                <h4 className={styles.archStepTitle}>Milestone Follow-Up</h4>
                <p className={styles.archStepDesc}>
                  If a user hasn&rsquo;t completed initial setup within 48 hours, automated check-in workflows offer assistance or booking links.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          11. CRM SNAPSHOTS AND REUSABLE BUSINESS SYSTEMS
          ==================================================================== */}
      <section className={styles.section} id="crm-snapshots">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Turnkey Infrastructure</span>
            <h2 className={styles.heading}>SaaS CRM Snapshots and Reusable Business Systems</h2>
            <p className={styles.subtitle}>
              Snapshots are the engine of verticalized SaaS. Pre-package your industry expertise into deployable templates that deliver immediate business value.
            </p>
          </div>

          <div className={styles.distinctionGrid}>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Sales & Intake Pipelines</h4>
              <p className={styles.distinctionDesc}>
                Pre-built opportunity boards with customized stages (e.g., &ldquo;New Lead&rdquo;, &ldquo;Consultation Booked&rdquo;, &ldquo;Estimate Sent&rdquo;, &ldquo;Won&rdquo;) engineered specifically for your target trade.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Automated Workflow Logic</h4>
              <p className={styles.distinctionDesc}>
                Turnkey trigger-and-action sequences for instant speed-to-lead response, appointment confirmation SMS, two-way review requests, and no-show follow-ups.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Calendars, Forms & Funnels</h4>
              <p className={styles.distinctionDesc}>
                Ready-to-use lead capture forms, round-robin team scheduling calendars, and high-converting website and funnel templates tailored to your vertical.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Push Updates & Version Control</h4>
              <p className={styles.distinctionDesc}>
                As you improve your snapshot workflows and email templates, HighLevel allows you to push asset updates across all existing client sub-accounts seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          12. CRM FEATURES AND CUSTOMER VALUE
          ==================================================================== */}
      <section className={`${styles.section} ${styles.sectionAlt}`} id="crm-features">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Platform Capabilities</span>
            <h2 className={styles.heading}>CRM Features Your SaaS Customers May Use</h2>
            <p className={styles.subtitle}>
              Empower your end users with an enterprise-grade suite of sales, marketing, and communication tools consolidated into a single login.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Unified Multi-Channel Inbox</h4>
              <p className={styles.distinctionDesc}>
                Consolidate two-way SMS, email, WhatsApp, Facebook Messenger, Instagram DMs, and live website chat into a single stream.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Smart Scheduling Calendars</h4>
              <p className={styles.distinctionDesc}>
                Sync with Google, Outlook, and iCloud calendars to provide clients with automated booking links, time-slot buffers, and SMS reminders.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Visual Pipeline Management</h4>
              <p className={styles.distinctionDesc}>
                Drag-and-drop Kanban opportunity boards that track deal stages, assign team tasks, and calculate projected pipeline revenue.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Funnels, Forms & Websites</h4>
              <p className={styles.distinctionDesc}>
                Intuitive visual builders allowing your customers to deploy high-converting landing pages, lead forms, and customer intake surveys.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Reputation Management</h4>
              <p className={styles.distinctionDesc}>
                Automated Google and Facebook review generation cadences that request feedback via SMS after successful service completion.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Invoicing & Payments</h4>
              <p className={styles.distinctionDesc}>
                Generate one-off invoices, recurring billing contracts, and Text-to-Pay payment links through integrated Stripe processing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          13. SAAS CRM AUTOMATION
          ==================================================================== */}
      <section className={styles.section} id="saas-automation">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Backend Orchestration</span>
            <h2 className={styles.heading}>Automate Your SaaS CRM Business Operations</h2>
            <p className={styles.subtitle}>
              Running a software business requires internal automation to manage signups, monitor account health, recover failed revenue, and support users.
            </p>
          </div>

          <div className={styles.distinctionGrid}>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Signup Alerts & Internal Routing</h4>
              <p className={styles.distinctionDesc}>
                When a new customer purchases a plan, automated webhooks notify your agency Slack channel, log the subscriber in your master database, and create onboarding tasks.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Involuntary Churn Prevention</h4>
              <p className={styles.distinctionDesc}>
                Stripe dunning webhooks trigger multi-step SMS and email alerts offering self-serve card update links before an account drops into cancellation.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Proactive Health Monitoring</h4>
              <p className={styles.distinctionDesc}>
                Track login activity. Sub-accounts with zero activity over 14 days automatically trigger soft check-in emails from your customer success team.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Connected System Integration</h4>
              <p className={styles.distinctionDesc}>
                Connect your SaaS operations with custom data pipelines through our{" "}
                <Link href="/services/workflow-automation-services/" className={styles.inlineLink}>
                  workflow automation services
                </Link>{" "}
                and{" "}
                <Link href="/services/ai-automation-services/" className={styles.inlineLink}>
                  AI automation services
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          14. AI CAPABILITIES FOR SAAS CRM
          ==================================================================== */}
      <section className={`${styles.section} ${styles.sectionAlt}`} id="ai-capabilities">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>AI-Powered Software</span>
            <h2 className={styles.heading}>Add AI-Powered Capabilities to Your SaaS CRM Offering</h2>
            <p className={styles.subtitle}>
              Elevate your software value proposition by incorporating conversational intelligence, automated appointment setting, and generative copy tools.
            </p>
          </div>

          <div className={styles.distinctionGrid}>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>Conversational AI</span>
              <h4 className={styles.distinctionTitle}>24/7 AI Booking Bots</h4>
              <p className={styles.distinctionDesc}>
                Deploy native HighLevel Conversation AI on SMS and webchat channels to answer common questions and guide leads directly into calendar bookings.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>Autonomous Systems</span>
              <h4 className={styles.distinctionTitle}>Multi-Step Agent Workflows</h4>
              <p className={styles.distinctionDesc}>
                Build intelligent workflows that evaluate lead intent, execute CRM updates, and trigger smart actions via our{" "}
                <Link href="/services/ai-agent-development-services/" className={styles.inlineLink}>
                  AI agent development services
                </Link>
                .
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>Knowledge Base</span>
              <h4 className={styles.distinctionTitle}>Grounding on Business Data</h4>
              <p className={styles.distinctionDesc}>
                Ground your support bot on specific company documentation, SOPs, and pricing guides through specialized{" "}
                <Link href="/services/rag-development-services/" className={styles.inlineLink}>
                  RAG development services
                </Link>
                .
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <span className={styles.distinctionBadge}>Custom Software</span>
              <h4 className={styles.distinctionTitle}>Proprietary Model Connectors</h4>
              <p className={styles.distinctionDesc}>
                Need custom webhooks connecting OpenAI, Claude, or Gemini to your CRM database? Learn how our{" "}
                <Link href="/services/ai-integration-services/" className={styles.inlineLink}>
                  AI integration services
                </Link>{" "}
                bridge systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          15. SAAS CRM BUSINESS ECONOMICS & FINANCIAL REALITY
          ==================================================================== */}
      <section className={styles.section} id="saas-economics">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Financial Framework</span>
            <h2 className={styles.heading}>Understanding SaaS CRM Revenue and Operating Costs</h2>
            <p className={styles.subtitle}>
              A transparent, grounded breakdown of the subscription software economic model—without unrealistic income claims or exaggerated margins.
            </p>
          </div>

          <div className={styles.economicsContainer}>
            <div className={styles.formulaBox}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f172a", marginBottom: "1.25rem" }}>
                Core Subscription Metric Definitions
              </h3>
              <div className={styles.formulaItem}>
                <div className={styles.formulaTitle}>Monthly Recurring Revenue (MRR)</div>
                <div className={styles.formulaEquation}>MRR = Total Active Paying Subscribers × Monthly Subscription Price</div>
                <p style={{ fontSize: "0.85rem", color: "#64748b", margin: "0.4rem 0 0" }}>
                  The normalized monthly subscription revenue generated by active accounts.
                </p>
              </div>

              <div className={styles.formulaItem}>
                <div className={styles.formulaTitle}>Net Monthly Operating Contribution</div>
                <div className={styles.formulaEquation}>Contribution = MRR + Rebilling Profits − (Platform Costs + Gateway Fees + Support)</div>
                <p style={{ fontSize: "0.85rem", color: "#64748b", margin: "0.4rem 0 0" }}>
                  Actual gross profit before general business taxes and administrative overhead.
                </p>
              </div>

              <div className={styles.formulaItem}>
                <div className={styles.formulaTitle}>Customer Acquisition Cost (CAC) vs Lifetime Value (LTV)</div>
                <div className={styles.formulaEquation}>LTV = (Average Revenue Per Account × Gross Margin %) ÷ Monthly Churn Rate</div>
                <p style={{ fontSize: "0.85rem", color: "#64748b", margin: "0.4rem 0 0" }}>
                  Sustainable SaaS operations require LTV to comfortably exceed CAC (typically 3:1 or higher).
                </p>
              </div>
            </div>

            <div className={styles.costTableCard}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f172a", marginBottom: "1.25rem" }}>
                Real-World Direct Operational Costs
              </h3>
              <div className={styles.costItem}>
                <div>
                  <div className={styles.costName}>HighLevel Agency Pro Plan</div>
                  <div className={styles.costDetail}>Core software platform & SaaS configurator engine</div>
                </div>
                <div className={styles.costValue}>$497 / mo</div>
              </div>

              <div className={styles.costItem}>
                <div>
                  <div className={styles.costName}>Stripe Processing Fees</div>
                  <div className={styles.costDetail}>Standard US merchant gateway fees per transaction</div>
                </div>
                <div className={styles.costValue}>2.9% + 30¢</div>
              </div>

              <div className={styles.costItem}>
                <div>
                  <div className={styles.costName}>Twilio / LC Telephony Usage</div>
                  <div className={styles.costDetail}>Raw SMS, phone numbers & minutes (re-billed to clients)</div>
                </div>
                <div className={styles.costValue}>Usage-Based</div>
              </div>

              <div className={styles.costItem}>
                <div>
                  <div className={styles.costName}>LC Email / Mailgun Sending</div>
                  <div className={styles.costDetail}>Raw email delivery (re-billed with markup)</div>
                </div>
                <div className={styles.costValue}>~$0.60 / 1k emails</div>
              </div>

              <div className={styles.costItem}>
                <div>
                  <div className={styles.costName}>Domain DNS & SSL Hosting</div>
                  <div className={styles.costDetail}>Cloudflare or registrar management</div>
                </div>
                <div className={styles.costValue}>~$12 – $20 / yr</div>
              </div>
            </div>
          </div>

          <div className={styles.calloutBox} style={{ marginTop: "2rem", background: "#fef2f2", borderColor: "#fecaca" }}>
            <h4 className={styles.calloutTitle} style={{ color: "#991b1b" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              No Unsupported Financial Guarantees
            </h4>
            <p className={styles.calloutText} style={{ color: "#7f1d1d" }}>
              MRR is not net profit. Launching a GoHighLevel SaaS CRM business does not guarantee passive income, automatic customer acquisition, or immediate profitability. Success requires market validation, active sales execution, quality customer onboarding, and ongoing technical support. GHLVertex provides the technical architecture; business execution remains your responsibility.
            </p>
          </div>
        </div>
      </section>

      {/* ====================================================================
          16. SAAS CRM VS TRADITIONAL AGENCY SERVICE MODEL
          ==================================================================== */}
      <section className={`${styles.section} ${styles.sectionAlt}`} id="saas-vs-agency">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Business Model Comparison</span>
            <h2 className={styles.heading}>SaaS CRM Business vs Traditional Agency Service Model</h2>
            <p className={styles.subtitle}>
              How packaging your capabilities into a recurring software subscription transforms predictability, fulfillment labor, and client retention.
            </p>
          </div>

          <div className={styles.tableContainer}>
            <table className={styles.responsiveTable}>
              <thead>
                <tr>
                  <th>Dimension</th>
                  <th>Traditional Service Agency</th>
                  <th>GoHighLevel SaaS CRM Business</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={styles.featureHighlight}>Revenue Structure</td>
                  <td>Project fees or fragile service retainers prone to monthly cancellation.</td>
                  <td>Predictable Monthly Recurring Revenue (MRR) billed automatically via Stripe.</td>
                </tr>
                <tr>
                  <td className={styles.featureHighlight}>Fulfillment Labor</td>
                  <td>Linear labor scaling: more clients require hiring more account managers and media buyers.</td>
                  <td>Sub-accounts and snapshots provision automatically with near-zero marginal labor per account.</td>
                </tr>
                <tr>
                  <td className={styles.featureHighlight}>Customer Retention</td>
                  <td>High churn (average agency retainer lifespan is 3 to 6 months).</td>
                  <td>High stickiness: clients rely on the CRM daily for contacts, leads, and sales conversations.</td>
                </tr>
                <tr>
                  <td className={styles.featureHighlight}>Client Value Anchor</td>
                  <td>Evaluated subjectively on vanity marketing metrics and campaign performance.</td>
                  <td>Anchored on essential operational utility: appointments booked, leads managed, reviews captured.</td>
                </tr>
                <tr>
                  <td className={styles.featureHighlight}>Hybrid Opportunity</td>
                  <td>Difficult to upsell software without proprietary engineering teams.</td>
                  <td>Sell software standalone ($197–$497/mo) or bundle with high-ticket managed marketing services.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ====================================================================
          17. GOHIGHLEVEL SAAS VS CUSTOM CRM DEVELOPMENT
          ==================================================================== */}
      <section className={styles.section} id="saas-vs-custom">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Strategic Decision</span>
            <h2 className={styles.heading}>GoHighLevel-Based SaaS CRM vs Building Your Own CRM Software</h2>
            <p className={styles.subtitle}>
              Understanding the critical differences in capital, timeline, maintenance, and intellectual property when choosing your software foundation.
            </p>
          </div>

          <div className={styles.tableContainer}>
            <table className={styles.responsiveTable}>
              <thead>
                <tr>
                  <th>Comparison Factor</th>
                  <th>GoHighLevel SaaS Mode Architecture</th>
                  <th>Custom CRM Software Engineering</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={styles.featureHighlight}>Time to Market</td>
                  <td>2 to 4 weeks for complete configuration, snapshot design, and launch testing.</td>
                  <td>6 to 18 months of intensive software architecture, backend, and frontend development.</td>
                </tr>
                <tr>
                  <td className={styles.featureHighlight}>Upfront Capital Cost</td>
                  <td>$2,500 – $7,500 implementation investment with GHLVertex.</td>
                  <td>$75,000 – $250,000+ in engineering salaries or custom development contracts.</td>
                </tr>
                <tr>
                  <td className={styles.featureHighlight}>Maintenance & DevOps</td>
                  <td>HighLevel manages cloud infrastructure, database redundancy, mobile apps, and security patches.</td>
                  <td>Requires dedicated DevOps engineers, continuous bug patching, and infrastructure scaling.</td>
                </tr>
                <tr>
                  <td className={styles.featureHighlight}>Proprietary IP</td>
                  <td>You own your brand, domain, workflows, snapshots, and customer relationships.</td>
                  <td>You own the underlying proprietary codebase and patentable software assets.</td>
                </tr>
                <tr>
                  <td className={styles.featureHighlight}>Best For</td>
                  <td>Marketing agencies, entrepreneurs, and consultants validating vertical market software.</td>
                  <td>Venture-backed technology startups requiring unique, proprietary algorithmic software.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p style={{ marginTop: "1.5rem", fontSize: "0.95rem", color: "#64748b", textAlign: "center" }}>
            Need proprietary web application development or custom AI engineering instead? Explore our{" "}
            <Link href="/services/custom-ai-development/" className={styles.inlineLink}>
              custom AI development company
            </Link>{" "}
            capabilities.
          </p>
        </div>
      </section>

      {/* ====================================================================
          18. SAAS CRM LAUNCH PROCESS (8 STAGES)
          ==================================================================== */}
      <section className={`${styles.section} ${styles.sectionAlt}`} id="launch-process">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Implementation Roadmap</span>
            <h2 className={styles.heading}>Our SaaS CRM Setup and Launch Process</h2>
            <p className={styles.subtitle}>
              A structured 8-stage engineering methodology ensuring your software, payment gateways, and onboarding cadences operate flawlessly.
            </p>
          </div>

          <div className={styles.processGrid}>
            <div className={styles.processCard}>
              <span className={styles.processStepTag}>Stage 01</span>
              <h3 className={styles.processStepTitle}>Business Discovery & Niche Strategy</h3>
              <p className={styles.processStepDesc}>
                We analyze your target market, evaluate competitor software in your vertical, and define the core features required to solve your clients&rsquo; primary pain points.
              </p>
              <div className={styles.processDeliverables}>Deliverable: SaaS Strategy & Scope Spec</div>
            </div>

            <div className={styles.processCard}>
              <span className={styles.processStepTag}>Stage 02</span>
              <h3 className={styles.processStepTitle}>HighLevel & Stripe Eligibility</h3>
              <p className={styles.processStepDesc}>
                We audit your HighLevel account tier (Agency Pro $497/mo), verify Stripe account merchant status, and ensure your business meets platform compliance criteria.
              </p>
              <div className={styles.processDeliverables}>Deliverable: Account Eligibility Sign-Off</div>
            </div>

            <div className={styles.processCard}>
              <span className={styles.processStepTag}>Stage 03</span>
              <h3 className={styles.processStepTitle}>Plan Structure & Feature Gating</h3>
              <p className={styles.processStepDesc}>
                We map your subscription tiers (Starter, Growth, Pro), configure feature permissions in the SaaS Configurator, and establish user and calendar limits per tier.
              </p>
              <div className={styles.processDeliverables}>Deliverable: SaaS Tier Permission Matrix</div>
            </div>

            <div className={styles.processCard}>
              <span className={styles.processStepTag}>Stage 04</span>
              <h3 className={styles.processStepTitle}>White-Label Branding & DNS</h3>
              <p className={styles.processStepDesc}>
                We connect custom domain CNAME records (app.yourbrand.com), configure SSL, upload high-resolution logos, and verify email sending records (SPF, DKIM, DMARC).
              </p>
              <div className={styles.processDeliverables}>Deliverable: Branded Portal & Verified DNS</div>
            </div>

            <div className={styles.processCard}>
              <span className={styles.processStepTag}>Stage 05</span>
              <h3 className={styles.processStepTitle}>Billing Gateway & Rebilling</h3>
              <p className={styles.processStepDesc}>
                We integrate Stripe, lock your billing currency, design responsive checkout pages, and configure telephony, SMS, and AI token rebilling profit multipliers.
              </p>
              <div className={styles.processDeliverables}>Deliverable: Live Checkout & Rebilling Engine</div>
            </div>

            <div className={styles.processCard}>
              <span className={styles.processStepTag}>Stage 06</span>
              <h3 className={styles.processStepTitle}>Snapshot & Workflow Engineering</h3>
              <p className={styles.processStepDesc}>
                We build or customize your master vertical snapshot, injecting pre-configured sales pipelines, appointment calendars, intake forms, and automated sequences.
              </p>
              <div className={styles.processDeliverables}>Deliverable: Tested Master Industry Snapshot</div>
            </div>

            <div className={styles.processCard}>
              <span className={styles.processStepTag}>Stage 07</span>
              <h3 className={styles.processStepTitle}>Onboarding & Sandbox QA</h3>
              <p className={styles.processStepDesc}>
                We conduct end-to-end sandbox purchase tests, validating automated sub-account provisioning, snapshot loading, credential delivery, and dunning workflows.
              </p>
              <div className={styles.processDeliverables}>Deliverable: End-to-End QA Validation Report</div>
            </div>

            <div className={styles.processCard}>
              <span className={styles.processStepTag}>Stage 08</span>
              <h3 className={styles.processStepTitle}>Documentation & Handoff</h3>
              <p className={styles.processStepDesc}>
                We deliver complete video SOPs documenting your platform settings, provide admin troubleshooting guides, and begin your 30-day post-launch support window.
              </p>
              <div className={styles.processDeliverables}>Deliverable: Video SOPs & 30-Day Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          19. SECURITY AND OPERATIONAL RELIABILITY
          ==================================================================== */}
      <section className={styles.section} id="saas-security">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Governance & Integrity</span>
            <h2 className={styles.heading}>SaaS CRM Security, Access Control, and Reliability</h2>
            <p className={styles.subtitle}>
              Ensuring multi-tenant customer isolation, strict role-based access, and enterprise data privacy across your software operations.
            </p>
          </div>

          <div className={styles.distinctionGrid}>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Sub-Account Data Isolation</h4>
              <p className={styles.distinctionDesc}>
                HighLevel maintains strict multi-tenant database partitioning. Sub-account users can never view or access records, pipelines, or contacts belonging to other customer accounts.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Role-Based Access Control (RBAC)</h4>
              <p className={styles.distinctionDesc}>
                Configure distinct permissions for customer admins, standard users, and read-only team members, preventing accidental deletion of workflows or billing settings.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Credential & API Governance</h4>
              <p className={styles.distinctionDesc}>
                All Stripe API keys, webhook signing secrets, and third-party tokens are secured inside encrypted platform vaults, never exposed in client-facing browser sessions.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Shared Security Responsibility</h4>
              <p className={styles.distinctionDesc}>
                HighLevel secures the cloud server infrastructure and compliance certifications (SOC 2, HIPAA eligibility); GHLVertex configures permissions; you enforce strong customer password policies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          20. SAAS CRM SETUP COST
          ==================================================================== */}
      <section className={`${styles.section} ${styles.sectionAlt}`} id="setup-cost">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Investment Transparency</span>
            <h2 className={styles.heading}>How Much Does SaaS CRM Setup Cost?</h2>
            <p className={styles.subtitle}>
              Clear, transparent budgeting covering professional implementation services, platform subscriptions, and transaction overhead.
            </p>
          </div>

          <div className={styles.economicsContainer}>
            <div className={styles.formulaBox}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f172a", marginBottom: "1rem" }}>
                GHLVertex Professional Implementation Services
              </h3>
              <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "#475569", marginBottom: "1.25rem" }}>
                Professional setup engagements typically range from <strong>$2,500 to $7,500</strong> as a one-time implementation fee depending on scope complexity:
              </p>
              <ul style={{ paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.6rem", fontSize: "0.9rem", color: "#334155" }}>
                <li><strong>Essential SaaS Launch ($2,500 – $3,500):</strong> Core Agency Pro SaaS configurator setup, custom domain branding, Stripe checkout funnel, 1 master industry snapshot, and standard onboarding email flow.</li>
                <li><strong>Advanced Multi-Tier Launch ($4,000 – $5,500):</strong> 3-tier SaaS plan configuration with feature gating, custom dunning workflows, 2 vertical snapshots, rebilling setup, and interactive setup checklist.</li>
                <li><strong>Comprehensive Agency Platform ($6,000 – $7,500):</strong> Custom CSS portal styling, advanced webhook telemetry, multi-snapshot library, Conversation AI bot integration, and staff training SOPs.</li>
              </ul>
            </div>

            <div className={styles.costTableCard}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f172a", marginBottom: "1rem" }}>
                Ongoing Platform & Software Fees
              </h3>
              <div className={styles.costItem}>
                <div>
                  <div className={styles.costName}>HighLevel Agency Pro Plan</div>
                  <div className={styles.costDetail}>Required for automated SaaS mode</div>
                </div>
                <div className={styles.costValue}>$497 / mo</div>
              </div>
              <div className={styles.costItem}>
                <div>
                  <div className={styles.costName}>Payment Gateway (Stripe)</div>
                  <div className={styles.costDetail}>Merchant credit card processing</div>
                </div>
                <div className={styles.costValue}>2.9% + 30¢ / txn</div>
              </div>
              <div className={styles.costItem}>
                <div>
                  <div className={styles.costName}>Telephony & Email Usage</div>
                  <div className={styles.costDetail}>Wholesale carrier rates (passed to clients)</div>
                </div>
                <div className={styles.costValue}>Rebilled at Profit</div>
              </div>
              <div className={styles.costItem}>
                <div>
                  <div className={styles.costName}>Custom Domain Hosting</div>
                  <div className={styles.costDetail}>DNS and SSL management</div>
                </div>
                <div className={styles.costValue}>~$15 / yr</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          21. LAUNCH READINESS CHECKLIST
          ==================================================================== */}
      <section className={styles.section} id="launch-checklist">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Pre-Launch Verification</span>
            <h2 className={styles.heading}>What You Need Before Launching Your SaaS CRM Business</h2>
            <p className={styles.subtitle}>
              Ensure all legal, financial, technical, and operational assets are organized before opening your software checkout to customers.
            </p>
          </div>

          <div className={styles.checklistGrid}>
            <div className={styles.checklistItem}>
              <div className={styles.checkIcon}>✓</div>
              <div>
                <h4 className={styles.checkTitle}>Defined Industry Niche</h4>
                <p className={styles.checkDesc}>Clear target customer profile with specific CRM, scheduling, or lead management pain points.</p>
              </div>
            </div>

            <div className={styles.checklistItem}>
              <div className={styles.checkIcon}>✓</div>
              <div>
                <h4 className={styles.checkTitle}>Registered Business Domain</h4>
                <p className={styles.checkDesc}>Full DNS administrative access to configure CNAME records (app.yourbrand.com) and email SPF/DKIM.</p>
              </div>
            </div>

            <div className={styles.checklistItem}>
              <div className={styles.checkIcon}>✓</div>
              <div>
                <h4 className={styles.checkTitle}>Verified Business Stripe Account</h4>
                <p className={styles.checkDesc}>Approved merchant processing account ready for recurring subscription billing and payout deposits.</p>
              </div>
            </div>

            <div className={styles.checklistItem}>
              <div className={styles.checkIcon}>✓</div>
              <div>
                <h4 className={styles.checkTitle}>HighLevel Agency Pro Plan</h4>
                <p className={styles.checkDesc}>Active $497/mo Agency Pro account unlocking the SaaS Configurator and automated provisioning.</p>
              </div>
            </div>

            <div className={styles.checklistItem}>
              <div className={styles.checkIcon}>✓</div>
              <div>
                <h4 className={styles.checkTitle}>Brand Identity Assets</h4>
                <p className={styles.checkDesc}>High-resolution vector logos, square favicons, and primary/secondary hex color codes for UI styling.</p>
              </div>
            </div>

            <div className={styles.checklistItem}>
              <div className={styles.checkIcon}>✓</div>
              <div>
                <h4 className={styles.checkTitle}>Subscription Tier Strategy</h4>
                <p className={styles.checkDesc}>Defined monthly/annual pricing, included features, user seat allowances, and upgrade thresholds.</p>
              </div>
            </div>

            <div className={styles.checklistItem}>
              <div className={styles.checkIcon}>✓</div>
              <div>
                <h4 className={styles.checkTitle}>Legal Terms & Policies</h4>
                <p className={styles.checkDesc}>Published Terms of Service, Privacy Policy, and Refund/Cancellation terms on your checkout domain.</p>
              </div>
            </div>

            <div className={styles.checklistItem}>
              <div className={styles.checkIcon}>✓</div>
              <div>
                <h4 className={styles.checkTitle}>Customer Support Protocol</h4>
                <p className={styles.checkDesc}>Designated email address, ticketing system, or outsourced support partner to assist paying subscribers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          22. TRUST AND COMPANY DIFFERENTIATION
          ==================================================================== */}
      <section className={`${styles.section} ${styles.sectionAlt}`} id="why-ghlvertex">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Why GHLVertex</span>
            <h2 className={styles.heading}>Why Choose GHLVertex for SaaS CRM Implementation?</h2>
            <p className={styles.subtitle}>
              We are CRM systems architects and automation engineers who build reliable, scalable software platforms on top of GoHighLevel.
            </p>
          </div>

          <div className={styles.distinctionGrid}>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Deep Architectural Expertise</h4>
              <p className={styles.distinctionDesc}>
                We don&rsquo;t just click buttons in settings. We understand webhooks, database partitioning, Stripe billing APIs, and DNS deliverability protocols.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>End-to-End Automation</h4>
              <p className={styles.distinctionDesc}>
                We design your customer journey from the first click on your pricing page to automated sub-account creation, credential delivery, and ongoing dunning.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Custom Snapshot Engineering</h4>
              <p className={styles.distinctionDesc}>
                We build high-converting industry snapshots designed around how your vertical actually operates, giving your software immediate competitive advantage.
              </p>
            </div>
            <div className={styles.distinctionCard}>
              <h4 className={styles.distinctionTitle}>Zero Proprietary Lock-In</h4>
              <p className={styles.distinctionDesc}>
                You retain 100% ownership of your HighLevel account, Stripe customers, custom domains, and snapshot assets. Complete transparency with video SOPs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          23. RELATED SERVICES
          ==================================================================== */}
      <section className={styles.section} id="related-services">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Complementary Capabilities</span>
            <h2 className={styles.heading}>Additional Services to Support Your SaaS CRM Business</h2>
            <p className={styles.subtitle}>
              Strengthen your technical foundation with specialized GoHighLevel setup, white-label fulfillment, and intelligent automation services.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <h3 className={styles.serviceCardTitle}>GoHighLevel Setup Services</h3>
                <p className={styles.serviceCardText}>
                  Need core CRM pipelines, calendar routing, phone configuration, and onboarding built for single-business or agency operations?
                </p>
              </div>
              <Link href="/services/ghl-setup-services/" className={styles.inlineLink}>
                Explore GHL Setup Services &rarr;
              </Link>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <h3 className={styles.serviceCardTitle}>GoHighLevel White Label Support</h3>
                <p className={styles.serviceCardText}>
                  Scale your agency without growing payroll. Outsource client troubleshooting, technical fulfillment, and backend maintenance under your brand.
                </p>
              </div>
              <Link href="/services/gohighlevel-white-label-support/" className={styles.inlineLink}>
                Explore White-Label Support &rarr;
              </Link>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <h3 className={styles.serviceCardTitle}>Workflow Automation Services</h3>
                <p className={styles.serviceCardText}>
                  Connect external databases, billing systems, and webhooks using n8n and Zapier to automate complex multi-app data pipelines.
                </p>
              </div>
              <Link href="/services/workflow-automation-services/" className={styles.inlineLink}>
                Explore Workflow Automation &rarr;
              </Link>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <h3 className={styles.serviceCardTitle}>AI Integration Services</h3>
                <p className={styles.serviceCardText}>
                  Connect OpenAI, Claude, or custom LLM endpoints directly into your SaaS database to power specialized generative intelligence tools.
                </p>
              </div>
              <Link href="/services/ai-integration-services/" className={styles.inlineLink}>
                Explore AI Integration Services &rarr;
              </Link>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <h3 className={styles.serviceCardTitle}>AI Consulting Services</h3>
                <p className={styles.serviceCardText}>
                  Strategic advisory, technical feasibility audits, and architecture roadmaps for businesses looking to integrate AI into their product suite.
                </p>
              </div>
              <Link href="/services/ai-consulting-services/" className={styles.inlineLink}>
                Explore AI Consulting Services &rarr;
              </Link>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.serviceCardHeader}>
                <h3 className={styles.serviceCardTitle}>Custom AI Development</h3>
                <p className={styles.serviceCardText}>
                  Building custom full-stack web applications, SaaS MVPs, and proprietary software beyond existing no-code platforms.
                </p>
              </div>
              <Link href="/services/custom-ai-development/" className={styles.inlineLink}>
                Explore Custom AI Development &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          24. FREQUENTLY ASKED QUESTIONS (FAQ)
          ==================================================================== */}
      <FaqAccordion
        eyebrow="Common Inquiries"
        heading="Frequently Asked Questions About SaaS CRM Setup"
        subtitle="Practical answers regarding GoHighLevel SaaS mode requirements, Stripe billing, snapshot engineering, and operational management."
        faqs={faqs}
      />

      {/* ====================================================================
          25. FINAL CONVERSION SECTION
          ==================================================================== */}
      <section className={styles.section} id="launch-consultation">
        <div className="container">
          <div className={styles.conversionCard}>
            <span className={styles.conversionEyebrow}>Ready to Launch?</span>
            <h2 className={styles.conversionTitle}>Ready to Launch Your Branded SaaS CRM Business?</h2>
            <p className={styles.conversionText}>
              Schedule a technical architecture call with GHLVertex. We will review your target niche, map your subscription plan tiers, and outline a complete turnkey implementation roadmap.
            </p>

            <div className={styles.ctaButtonGroup}>
              <Link href={siteConfig.links.calendly} className={styles.primaryCtaBtn}>
                Book a SaaS CRM Launch Consultation
              </Link>
              <Link href="/contact/" className={styles.secondaryCtaBtn}>
                Discuss Your SaaS CRM Requirements
              </Link>
            </div>

            <div className={styles.prepListWrap}>
              <div className={styles.prepListTitle}>Recommended Information to Prepare for Your Call</div>
              <ul className={styles.prepList}>
                <li className={styles.prepItem}>• Target customer industry and market profile</li>
                <li className={styles.prepItem}>• HighLevel account tier status ($497 Pro status)</li>
                <li className={styles.prepItem}>• Desired subscription tiers and pricing structure</li>
                <li className={styles.prepItem}>• Verified Stripe account access readiness</li>
                <li className={styles.prepItem}>• Existing snapshot assets or industry templates</li>
                <li className={styles.prepItem}>• Target launch timeline and priorities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
