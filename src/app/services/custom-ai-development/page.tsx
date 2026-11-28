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
} from "@/components/services";
import styles from "./CustomAiServices.module.css";

export const metadata: Metadata = {
  title: {
    absolute: "Custom AI Development Company | GHLVertex",
  },
  description:
    "GHLVertex is a custom AI development company building AI-powered software, business applications, and tailored solutions. Discuss your AI project today.",
  alternates: {
    canonical: "/services/custom-ai-development/",
  },
  openGraph: {
    title: "Custom AI Development Company | GHLVertex",
    description:
      "GHLVertex is a custom AI development company building AI-powered software, business applications, and tailored solutions. Discuss your AI project today.",
    url: `${siteConfig.url}/services/custom-ai-development/`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom AI Development Company | GHLVertex",
    description:
      "GHLVertex is a custom AI development company building AI-powered software, business applications, and tailored solutions. Discuss your AI project today.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Custom AI Development", href: "/services/custom-ai-development/" },
];

const faqs = [
  {
    question: "What does a custom AI development company do?",
    answer:
      "A custom AI development company designs, builds, and deploys software applications with integrated artificial intelligence capabilities tailored to specific business requirements. Rather than training models from scratch, a custom AI development company typically connects approved frontier foundation models (such as GPT-4o, Claude 3.5 Sonnet, or open-weight alternatives) to private business logic, databases, APIs, and user interfaces, with rigorous testing, security guardrails, and ongoing maintenance.",
  },
  {
    question: "What are custom AI development services?",
    answer:
      "Custom AI development services encompass the complete software engineering lifecycle required to deliver AI-powered applications. This includes requirements discovery, technical feasibility analysis, software architecture design, API and model integration, semantic retrieval engineering, user interface development, automated evaluation testing, cloud deployment, and system maintenance.",
  },
  {
    question: "How much does custom AI development cost?",
    answer:
      "Custom AI development costs vary according to project scope, application complexity, data requirements, and integration depth. Focused proof-of-concept prototypes typically range between $5,000 and $10,000; production-grade minimum viable products (MVPs) or focused business applications generally range from $12,000 to $25,000; and comprehensive multi-system enterprise platforms range from $30,000 upwards. Ongoing infrastructure, API tokens, and maintenance are scoped separately based on usage.",
  },
  {
    question: "How long does it take to develop a custom AI application?",
    answer:
      "A focused proof-of-concept can often be delivered in 2 to 4 weeks. A functional minimum viable product (MVP) with core user authentication, API connectors, and basic workflows generally takes 6 to 10 weeks. Comprehensive multi-tenant SaaS platforms or complex enterprise system integrations typically require 12 to 16 weeks depending on integration complexity and testing requirements.",
  },
  {
    question: "What types of AI applications can GHLVertex develop?",
    answer:
      "GHLVertex develops full-stack web applications with generative AI capabilities, internal knowledge assistants with semantic search, AI-powered CRM workflows and copilots (with specialized GoHighLevel connectivity), automated document processing engines, AI SaaS products with user authentication and billing, and autonomous agent systems that execute multi-step business actions across verified tools.",
  },
  {
    question: "What is the difference between custom AI and off-the-shelf AI software?",
    answer:
      "Off-the-shelf AI tools offer standardized functionality with rapid setup and low upfront costs, but they cannot adapt to unique internal workflows, rarely integrate deeply with private databases, and create ongoing per-seat subscription overhead. Custom AI development builds software tailored precisely to your operational workflows, integrates with your specific CRM and databases, and creates proprietary technical assets with flexible deployment options.",
  },
  {
    question: "Can you add AI capabilities to existing software?",
    answer:
      "Yes. We frequently integrate AI capabilities into existing web applications, internal tools, and CRM platforms without rebuilding the entire software stack. We achieve this by engineering clean REST or WebSocket microservices that connect your frontend and databases to AI orchestration pipelines and approved foundation models.",
  },
  {
    question: "Can GHLVertex help develop an AI MVP?",
    answer:
      "Yes. We specialize in rapid AI MVP development for startups and established businesses seeking to validate new product concepts. We focus on core high-value features, responsive user interfaces, reliable model orchestration, and structured evaluation datasets, enabling you to gather real user feedback before investing in full-scale platform expansion.",
  },
  {
    question: "Does custom AI development require training a new model?",
    answer:
      "No. The vast majority of business applications do not require training foundation models from scratch, which costs millions of dollars. Instead, modern custom AI development leverages advanced prompt engineering, retrieval-augmented generation (RAG), structured API tool calling, and fine-tuning only when specifically justified by style or formatting constraints.",
  },
  {
    question: "Can AI applications integrate with existing CRMs like GoHighLevel?",
    answer:
      "Yes. GHLVertex has deep architectural expertise in GoHighLevel CRM integration, alongside standard CRM platforms like Salesforce and HubSpot. We engineer custom middleware and webhooks that allow AI applications to query customer records, create opportunities, update pipeline stages, and trigger automated follow-ups.",
  },
  {
    question: "How are custom AI applications tested and evaluated?",
    answer:
      "We apply a dual-track testing methodology: traditional software testing (unit tests, API integration tests, load testing, security scans) combined with AI-specific evaluation suites. AI evaluation tests measure factual accuracy, semantic relevance, structured output compliance (JSON schema validation), tool execution reliability, and latency telemetry using benchmark datasets.",
  },
  {
    question: "Who owns the developed source code and intellectual property?",
    answer:
      "Under our standard professional services contracts, clients retain ownership of the custom application source code, proprietary prompt libraries, custom schemas, and database designs developed for their project upon receipt of full payment. Third-party libraries, foundation models, and open-source dependencies remain subject to their respective open-source licenses and provider terms.",
  },
];

export default function CustomAiDevelopmentPage() {
  const currentUrl = "/services/custom-ai-development/";
  const pageSchema = getWebPageSchema({
    title: "Custom AI Development Company | GHLVertex",
    description: metadata.description as string,
    url: currentUrl,
  });
  const serviceSchema = getServiceSchema({
    name: "Custom AI Development Services",
    description: metadata.description as string,
    url: currentUrl,
    serviceType: "Custom AI Software Development & Business Application Engineering",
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

      {/* =====================================================================
          SECTION 01: HERO
          ===================================================================== */}
      <ServiceHero
        eyebrow="Custom AI Software Engineering"
        h1="Custom AI Development Company for Business Solutions"
        description="Build AI-powered software around your business requirements instead of relying solely on generic tools. GHLVertex helps businesses design and develop custom AI applications, integrate suitable AI models, connect existing systems, and implement solutions aligned with practical operational and product objectives."
        primaryCtaText="Book a Custom AI Consultation"
        primaryCtaHref={siteConfig.links.calendly}
        secondaryCtaText="Explore AI Solutions"
        secondaryCtaHref="#custom-solutions"
        targetAudience="SaaS Founders, Business Leaders, Operations Executives & Product Teams"
        outcomeText="Purpose-Built Applications, Controlled Business Logic & Enterprise System Integration"
        diagramTitle="Custom AI Software Architecture Overview"
        flowSteps={[
          { label: "1. Interface & Auth", sublabel: "Next.js UI, JWT Auth, Role-Based Access" },
          { label: "2. Backend Services", sublabel: "FastAPI / Node.js, API Gateway, DB Logic" },
          { label: "3. AI Orchestration", sublabel: "LangGraph, RAG Retrieval, Tool Calling" },
          { label: "4. Model Execution", sublabel: "OpenAI, Claude, Gemini, Private Embeddings" },
          { label: "5. Guardrails & Output", sublabel: "Schema Validation, PII Filter, Telemetry" },
        ]}
        highlights={[
          "Full-Stack Web & AI Application Engineering",
          "Deep CRM & Database Integration (GoHighLevel, SQL)",
          "Structured Evaluation & Benchmark Testing",
          "Transparent Code Handoff & Architecture Ownership",
        ]}
      />

      {/* =====================================================================
          SECTION 02: DIRECT ANSWER (GEO & AEO)
          ===================================================================== */}
      <section className={styles.extendedWrap}>
        <div className="container">
          <DirectAnswer
            question="What Does a Custom AI Development Company Do?"
            answer="A custom AI development company designs, builds, and deploys software applications with integrated artificial intelligence capabilities tailored to specific business requirements. Rather than forcing organizations into rigid, one-size-fits-all SaaS tools or requiring costly model training from scratch, a custom AI development company connects approved foundation models to private business data, internal workflows, and APIs with robust validation, security, and continuous evaluation."
            keyTakeaways={[
              "Builds purpose-driven software applications around validated operational requirements and product specifications.",
              "Connects frontier LLMs to proprietary databases, document stores, and CRM systems via secure API integrations.",
              "Applies rigorous software engineering practices: authentication, structured output validation, error fallbacks, and telemetry.",
              "Delivers complete working software, API contracts, and architecture documentation without perpetual third-party vendor lock-in.",
            ]}
          />

          <div className={styles.extendedDirectAnswer} style={{ marginTop: "2rem" }}>
            <h3 className={styles.extendedTitle}>
              Engineering Business Logic Around Foundation Models
            </h3>
            <p className={styles.extendedParagraph}>
              Custom AI development does not typically mean training a multi-billion-parameter model from raw scratch. For more than 95% of commercial use cases, training proprietary base weights is both economically inefficient and unnecessary. Instead, an experienced <strong>custom AI development company</strong> architects the entire software ecosystem surrounding existing foundation models: the user interface, database schemas, secure authentication layers, retrieval-augmented generation (RAG) pipelines, deterministic business rules, and external tool connectors.
            </p>
            <p className={styles.extendedParagraph}>
              By treating foundation models as probabilistic reasoning engines embedded within deterministic software boundaries, businesses gain the reasoning power of modern artificial intelligence while retaining complete control over customer data, operational permissions, brand tone, and compliance standards.
            </p>

            <div className={styles.exampleCallout}>
              <div className={styles.exampleTitle}>Practical Business Implementation Example</div>
              <p className={styles.exampleText}>
                <strong>Scenario:</strong> A specialty commercial equipment distributor operates on GoHighLevel CRM and an internal inventory database. Rather than having customer support reps manually cross-reference 500-page manufacturer spec sheets and call inventory managers, GHLVertex builds a custom web portal. The application authenticates team members, translates inbound customer inquiries into structured queries, retrieves verified specifications through a private vector store, confirms real-time stock levels via API, and generates a formatted quote for rep approval in seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: WHEN BUSINESSES NEED CUSTOM AI
          ===================================================================== */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Strategic Fit</span>
            <h2 className={styles.heading}>
              When Should Your Business Invest in Custom AI Development?
            </h2>
            <p className={styles.subtitle}>
              Custom AI software delivers immense strategic value when standardized tools fall short, but it is not necessary for every operational scenario. Here is how to evaluate whether custom development is the right investment.
            </p>
          </div>

          <div className={styles.grid2}>
            <div className={styles.card}>
              <div className={styles.cardNumber}>INDICATORS FOR CUSTOM AI</div>
              <h3 className={styles.cardTitle}>When Custom AI Development Is Justified</h3>
              <p className={styles.cardDesc}>
                Investing in custom AI software engineering is appropriate when your operational requirements, data boundaries, or commercial goals demand tailored capabilities:
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>Proprietary Workflow Logic:</strong> Your business processes follow unique multi-step rules that off-the-shelf software cannot replicate.</span>
                </li>
                <li className={styles.cardItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>Deep Multi-System Coordination:</strong> You need AI to read from and write back to legacy databases, internal ERPs, and your CRM simultaneously.</span>
                </li>
                <li className={styles.cardItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>Granular Access & Permission Controls:</strong> Different employee tiers or client roles require strict data isolation and filtered model context.</span>
                </li>
                <li className={styles.cardItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>AI SaaS Product & MVP Launch:</strong> You are launching a commercial AI product and require complete control over user accounts, billing, and IP.</span>
                </li>
                <li className={styles.cardItem}>
                  <span className={styles.checkIcon}>✓</span>
                  <span><strong>Per-Seat SaaS Cost Escalation:</strong> Growing team headcount makes renting generic AI tools at $40–$100/seat/month economically unsustainable.</span>
                </li>
              </ul>
            </div>

            <div className={styles.card}>
              <div className={styles.cardNumber}>STANDARD ALTERNATIVES</div>
              <h3 className={styles.cardTitle}>When Off-the-Shelf Tools Make More Sense</h3>
              <p className={styles.cardDesc}>
                We believe in architectural honesty. Custom AI development may be unnecessary if your needs can be met cleanly with standardized solutions:
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}>
                  <span className={styles.checkIcon}>•</span>
                  <span><strong>Standard Content Drafting:</strong> Basic blog ideation, ad copy writing, or email rephrasing is handled cost-effectively by off-the-shelf consumer tools.</span>
                </li>
                <li className={styles.cardItem}>
                  <span className={styles.checkIcon}>•</span>
                  <span><strong>Simple Linear Automations:</strong> Moving a contact from a form to a spreadsheet is best solved using rule-based <Link href="/services/workflow-automation-services/" className={styles.inlineLink}>workflow automation services</Link>.</span>
                </li>
                <li className={styles.cardItem}>
                  <span className={styles.checkIcon}>•</span>
                  <span><strong>Uncertain Product Demand:</strong> If the core value proposition has not yet been validated with users, a manual concierge test should precede custom software code.</span>
                </li>
                <li className={styles.cardItem}>
                  <span className={styles.checkIcon}>•</span>
                  <span><strong>Native CRM Features:</strong> If your requirements can be satisfied entirely using native GoHighLevel AI features, our <Link href="/services/ghl-setup-services/" className={styles.inlineLink}>GHL setup services</Link> are faster and lower cost.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: CUSTOM AI DEVELOPMENT SOLUTIONS
          ===================================================================== */}
      <section id="custom-solutions" className={styles.sectionNormal}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Capabilities</span>
            <h2 className={styles.heading}>
              Custom AI Development Services Tailored to Your Business
            </h2>
            <p className={styles.subtitle}>
              From full-stack web applications and AI MVPs to internal operational copilots and database query engines, we build robust software assets engineered for your specific objectives.
            </p>
          </div>

          <div className={styles.grid3}>
            {/* Capability 1 */}
            <div className={styles.card}>
              <div className={styles.cardBadge}>Core Service</div>
              <div className={styles.cardIcon}>💻</div>
              <h3 className={styles.cardTitle}>Custom AI Software Development</h3>
              <p className={styles.cardDesc}>
                Full-stack software engineering that embeds generative AI reasoning into purpose-built web applications, internal administration panels, and automated backend systems designed around your operational logic.
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Modern Next.js frontend with responsive UI</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Robust Python / FastAPI or Node.js microservices</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Schema-validated model outputs with error recovery</li>
              </ul>
            </div>

            {/* Capability 2 */}
            <div className={styles.card}>
              <div className={styles.cardBadge}>Applications</div>
              <div className={styles.cardIcon}>📱</div>
              <h3 className={styles.cardTitle}>AI Application Development</h3>
              <p className={styles.cardDesc}>
                Interactive web-based applications for client-facing portals, executive business intelligence, automated report generation, and natural-language database query interfaces that non-technical staff can operate safely.
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Streaming response interfaces with low perceived latency</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Read-only SQL generation with strict query boundaries</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Role-based access control and tenant isolation</li>
              </ul>
            </div>

            {/* Capability 3 */}
            <div className={styles.card}>
              <div className={styles.cardBadge}>Generative AI</div>
              <div className={styles.cardIcon}>⚡</div>
              <h3 className={styles.cardTitle}>Generative AI Application Development</h3>
              <p className={styles.cardDesc}>
                Integrating state-of-the-art multimodal models into production products for automated document summarization, complex unstructured extraction, automated contract analysis, and structured content synthesis.
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Multi-model routing (OpenAI, Claude, Gemini)</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Structured JSON output enforcement via Pydantic / Zod</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Token consumption monitoring and caching layers</li>
              </ul>
            </div>

            {/* Capability 4 */}
            <div className={styles.card}>
              <div className={styles.cardBadge}>MVP & Startups</div>
              <div className={styles.cardIcon}>🚀</div>
              <h3 className={styles.cardTitle}>AI Product and MVP Development</h3>
              <p className={styles.cardDesc}>
                Accelerate new product concepts from idea to working minimum viable product. We build focused, testable software prototypes that validate customer demand and core AI functionality while maintaining architectural integrity.
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Focused scope prioritizing core differentiator features</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Scalable modular code ready for post-launch expansion</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> User feedback capture and evaluation telemetry</li>
              </ul>
            </div>

            {/* Capability 5 */}
            <div className={styles.card}>
              <div className={styles.cardBadge}>SaaS Architecture</div>
              <div className={styles.cardIcon}>🏢</div>
              <h3 className={styles.cardTitle}>AI SaaS Development</h3>
              <p className={styles.cardDesc}>
                End-to-end software product development for AI-powered SaaS offerings, including user registration, subscription billing, multi-tenant database partitioning, API rate limiting, and per-user token usage governance.
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Multi-tenant data segregation with secure access tokens</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Stripe billing integration with tiered usage limits</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Admin analytics dashboard for cost and error tracking</li>
              </ul>
            </div>

            {/* Capability 6 */}
            <div className={styles.card}>
              <div className={styles.cardBadge}>Business Systems</div>
              <div className={styles.cardIcon}>⚙️</div>
              <h3 className={styles.cardTitle}>AI-Powered Business Applications</h3>
              <p className={styles.cardDesc}>
                Custom operational tools that connect your daily business activities to AI intelligence: intake triage, automated proposal drafting, customer support escalation, and workflow automation tightly coupled with GoHighLevel CRM.
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Two-way synchronization with CRM contacts and pipelines</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Automated document ingestion and information extraction</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Human-in-the-loop review queues for sensitive tasks</li>
              </ul>
            </div>

            {/* Capability 7 */}
            <div className={styles.card}>
              <div className={styles.cardBadge}>Enhancement</div>
              <div className={styles.cardIcon}>🔌</div>
              <h3 className={styles.cardTitle}>Existing Software AI Enhancement</h3>
              <p className={styles.cardDesc}>
                Modernize legacy software without a complete rewrite. We engineer microservices and API gateways that inject intelligent copilots, smart search, and automated data categorization into your existing tech stack.
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Clean REST and WebSocket API interfaces</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Non-intrusive integration preserving legacy stability</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Contextual sidebar widgets and extension components</li>
              </ul>
            </div>

            {/* Capability 8 */}
            <div className={styles.card}>
              <div className={styles.cardBadge}>Connectivity</div>
              <div className={styles.cardIcon}>🔗</div>
              <h3 className={styles.cardTitle}>Custom AI Model & API Integration</h3>
              <p className={styles.cardDesc}>
                Connect foundation models, private vector databases, and enterprise applications into high-reliability data pipelines. For deep connector engineering, explore our specialized <Link href="/services/ai-integration-services/" className={styles.inlineLink}>AI integration services</Link>.
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> HighLevel API, webhook, and custom action integration</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Multi-model provider fallbacks and circuit breakers</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> Vector database indexing (Pinecone, Qdrant, pgvector)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: CUSTOM AI SOFTWARE ARCHITECTURE
          ===================================================================== */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>System Blueprint</span>
            <h2 className={styles.heading}>How Custom AI Applications Are Built</h2>
            <p className={styles.subtitle}>
              A production-ready AI software application requires far more than an API call to a foundation model. Here is the multi-tier architectural blueprint we engineer for reliability, data security, and sub-second performance.
            </p>
          </div>

          <div className={styles.archBox}>
            <div className={styles.archHeader}>
              <span className={styles.archTitle}>Production Custom AI Application Blueprint</span>
              <span className={styles.archBadge}>Enterprise Multi-Tier Architecture</span>
            </div>

            <div className={styles.archLayers}>
              {/* Layer 1 */}
              <div className={styles.layerNode}>
                <span className={styles.layerIndex}>Layer 1: Frontend</span>
                <div className={styles.layerContent}>
                  <div className={styles.layerTitle}>Application Interface & Authentication</div>
                  <div className={styles.layerDesc}>
                    Responsive web interface (Next.js/React) providing user login, session management, streaming conversation views, dashboard analytics, and accessible interaction components.
                  </div>
                </div>
                <div className={styles.layerTech}>Next.js • TypeScript • Tailwind • JWT / OAuth</div>
              </div>

              {/* Layer 2 */}
              <div className={styles.layerNode}>
                <span className={styles.layerIndex}>Layer 2: API Gateway</span>
                <div className={styles.layerContent}>
                  <div className={styles.layerTitle}>Application Gateway & Business Logic</div>
                  <div className={styles.layerDesc}>
                    Backend services handling user authorization, rate limiting, request validation, transaction management, and execution of deterministic business rules before touching any AI models.
                  </div>
                </div>
                <div className={styles.layerTech}>Python (FastAPI) / Node.js • Redis Cache • Rate Limiter</div>
              </div>

              {/* Layer 3 */}
              <div className={styles.layerNode}>
                <span className={styles.layerIndex}>Layer 3: Orchestration</span>
                <div className={styles.layerContent}>
                  <div className={styles.layerTitle}>AI Orchestration & Context Retrieval</div>
                  <div className={styles.layerDesc}>
                    Dynamic prompt assembly, agent state management, and retrieval-augmented generation (RAG) that queries private vector databases for verified company context and policy snippets.
                  </div>
                </div>
                <div className={styles.layerTech}>LangChain • LangGraph • pgvector • Pinecone • BM25</div>
              </div>

              {/* Layer 4 */}
              <div className={styles.layerNode}>
                <span className={styles.layerIndex}>Layer 4: Model Execution</span>
                <div className={styles.layerContent}>
                  <div className={styles.layerTitle}>Approved Foundation Models & Tool Bus</div>
                  <div className={styles.layerDesc}>
                    Inference execution using selected frontier models with strict temperature controls, structured tool calling protocols, and automatic failovers if a provider experiences latency spikes.
                  </div>
                </div>
                <div className={styles.layerTech}>OpenAI GPT-4o • Claude 3.5 Sonnet • Gemini 1.5 • Open-Weight</div>
              </div>

              {/* Layer 5 */}
              <div className={styles.layerNode}>
                <span className={styles.layerIndex}>Layer 5: Guardrails</span>
                <div className={styles.layerContent}>
                  <div className={styles.layerTitle}>Output Validation, Business Rules & Security</div>
                  <div className={styles.layerDesc}>
                    Model output is sanitized and verified against strict schema contracts. Content filters inspect for hallucinations, PII leakage, or invalid commands before presenting data to users or executing actions.
                  </div>
                </div>
                <div className={styles.layerTech}>Pydantic / Zod Schemas • Output Guardrails • PII Redaction</div>
              </div>

              {/* Layer 6 */}
              <div className={styles.layerNode}>
                <span className={styles.layerIndex}>Layer 6: Operations</span>
                <div className={styles.layerContent}>
                  <div className={styles.layerTitle}>Telemetry, Audit Logging & Human Oversight</div>
                  <div className={styles.layerDesc}>
                    Real-time monitoring of token consumption, latency, error rates, and user interactions. High-risk operations route to human verification queues for operational safety.
                  </div>
                </div>
                <div className={styles.layerTech}>Telemetry Logging • Datadog / OpenTelemetry • Human Review Queue</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06: CUSTOM AI VS OFF-THE-SHELF AI
          ===================================================================== */}
      <section className={styles.sectionNormal}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Comparative Analysis</span>
            <h2 className={styles.heading}>
              Custom AI Development vs Off-the-Shelf AI Software
            </h2>
            <p className={styles.subtitle}>
              Understanding the trade-offs between purchasing commercial AI software subscriptions and building a purpose-driven custom AI application helps businesses make sound technological and financial investments.
            </p>
          </div>

          <div className={styles.tableContainer}>
            <table className={styles.comparisonTable}>
              <thead>
                <tr>
                  <th>Decision Factor</th>
                  <th>Off-the-Shelf Commercial AI SaaS</th>
                  <th>Custom AI Application Development</th>
                  <th>Business Impact</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={styles.dimensionName}>Workflow Specificity</td>
                  <td>Generic features designed for mass-market appeal; cannot adapt to idiosyncratic internal workflows.</td>
                  <td>Engineered specifically to mirror and automate your exact business processes and operational SOPs.</td>
                  <td>Eliminates manual workarounds and forced process compromises.</td>
                </tr>
                <tr>
                  <td className={styles.dimensionName}>System & CRM Integration</td>
                  <td>Limited to basic third-party connectors (Zapier); cannot deeply interact with proprietary databases or custom HighLevel pipelines.</td>
                  <td>Native two-way integration with your GoHighLevel CRM, PostgreSQL, legacy ERPs, and internal APIs.</td>
                  <td>Zero copy-pasting between disconnected browser tabs.</td>
                </tr>
                <tr>
                  <td className={styles.dimensionName}>Data Privacy & Control</td>
                  <td>Customer data passes through third-party servers governed by generic multi-tenant privacy policies.</td>
                  <td>Deployed within your dedicated cloud tenant with strict zero-training API agreements and encryption.</td>
                  <td>Protects client confidentiality, proprietary IP, and compliance standing.</td>
                </tr>
                <tr>
                  <td className={styles.dimensionName}>User Permissions & RBAC</td>
                  <td>Coarse, all-or-nothing access permissions across entire company accounts.</td>
                  <td>Granular role-based access control (RBAC) ensuring employees only query data authorized for their role.</td>
                  <td>Prevents unauthorized internal information exposure.</td>
                </tr>
                <tr>
                  <td className={styles.dimensionName}>Cost Structure</td>
                  <td>Low upfront cost, but recurring per-seat fees ($30–$100/user/month) scale aggressively with team growth.</td>
                  <td>Upfront engineering investment followed by low, direct model API consumption costs (fractions of a cent per request).</td>
                  <td>Substantially lower total cost of ownership (TCO) at scale.</td>
                </tr>
                <tr>
                  <td className={styles.dimensionName}>IP & Asset Creation</td>
                  <td>Zero intellectual property ownership. You rent software that can change features or pricing at will.</td>
                  <td>Full code and architecture ownership per contract terms. Creates tangible, valuation-enhancing company IP.</td>
                  <td>Builds lasting enterprise equity and competitive defensibility.</td>
                </tr>
                <tr>
                  <td className={styles.dimensionName}>Time to Deployment</td>
                  <td>Instant setup (hours to days) for standardized capabilities.</td>
                  <td>Requires 4 to 12 weeks of disciplined engineering, testing, and deployment.</td>
                  <td>Off-the-shelf wins on speed; custom wins on fit and long-term moat.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07: AI MVP AND PRODUCT DEVELOPMENT
          ===================================================================== */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Product Lifecycle</span>
            <h2 className={styles.heading}>
              From AI Product Idea to Minimum Viable Product
            </h2>
            <p className={styles.subtitle}>
              Building an AI product requires a disciplined product development framework to manage technical uncertainty, model variability, and scope before committing to full-scale platform expansion.
            </p>
          </div>

          <div className={styles.lifecycleGrid}>
            {/* Stage 1 */}
            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 01</span>
                <span className={styles.lifecycleTimeline}>Weeks 1–2</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Problem & User Validation</h3>
              <p className={styles.lifecycleDesc}>
                Define the core business problem, identify specific user personas, and formulate clear operational metrics. We determine whether generative AI is genuinely the optimal solution or if traditional automation is superior.
              </p>
              <div className={styles.lifecycleOutputs}>
                <span className={styles.outputLabel}>Key Deliverable:</span> Problem Specification & Feasibility Brief
              </div>
            </div>

            {/* Stage 2 */}
            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 02</span>
                <span className={styles.lifecycleTimeline}>Weeks 2–3</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Technical Feasibility & Architecture</h3>
              <p className={styles.lifecycleDesc}>
                Evaluate model capabilities against required tasks, assess data availability, design prompt strategies, and establish initial system architecture and schema contracts.
              </p>
              <div className={styles.lifecycleOutputs}>
                <span className={styles.outputLabel}>Key Deliverable:</span> Technical Architecture Blueprint & API Contracts
              </div>
            </div>

            {/* Stage 3 */}
            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 03</span>
                <span className={styles.lifecycleTimeline}>Weeks 3–4</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Proof of Concept (PoC)</h3>
              <p className={styles.lifecycleDesc}>
                Build an isolated technical prototype validating that the AI model can reliably complete the core cognitive task (e.g. document parsing or natural language query generation) with acceptable accuracy.
              </p>
              <div className={styles.lifecycleOutputs}>
                <span className={styles.outputLabel}>Key Deliverable:</span> Working Model Pipeline & Accuracy Benchmark
              </div>
            </div>

            {/* Stage 4 */}
            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 04</span>
                <span className={styles.lifecycleTimeline}>Weeks 5–8</span>
              </div>
              <h3 className={styles.lifecycleTitle}>MVP Development & Integration</h3>
              <p className={styles.lifecycleDesc}>
                Engineer the complete application layer: user authentication, responsive UI, backend microservices, database connections, and external CRM webhooks into a cohesive product.
              </p>
              <div className={styles.lifecycleOutputs}>
                <span className={styles.outputLabel}>Key Deliverable:</span> Fully Functional MVP Application
              </div>
            </div>

            {/* Stage 5 */}
            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 05</span>
                <span className={styles.lifecycleTimeline}>Weeks 8–10</span>
              </div>
              <h3 className={styles.lifecycleTitle}>User Feedback & Evaluation Testing</h3>
              <p className={styles.lifecycleDesc}>
                Deploy the MVP to initial beta users, measure real-world task completion quality, collect feedback, monitor token consumption, and execute automated regression evaluation suites.
              </p>
              <div className={styles.lifecycleOutputs}>
                <span className={styles.outputLabel}>Key Deliverable:</span> User Telemetry Report & Refinement Roadmap
              </div>
            </div>

            {/* Stage 6 */}
            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 06</span>
                <span className={styles.lifecycleTimeline}>Ongoing</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Production Scaling & Expansion</h3>
              <p className={styles.lifecycleDesc}>
                Harden infrastructure for broad commercial launch: implement multi-tenant partitioning, advanced rate limiting, automated backup systems, and continuous model optimization.
              </p>
              <div className={styles.lifecycleOutputs}>
                <span className={styles.outputLabel}>Key Deliverable:</span> Scalable Production Environment & SOPs
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08: AI MODEL AND TECHNOLOGY SELECTION
          ===================================================================== */}
      <section className={styles.sectionNormal}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Model Engineering</span>
            <h2 className={styles.heading}>
              Choosing the Right AI Models and Technologies
            </h2>
            <p className={styles.subtitle}>
              The largest or most expensive model is rarely the right engineering choice for every task. We evaluate models systematically based on task complexity, latency, context requirements, and token economics.
            </p>
          </div>

          <div className={styles.grid3}>
            <div className={styles.card}>
              <div className={styles.cardNumber}>EVALUATION FACTOR 01</div>
              <h3 className={styles.cardTitle}>Reasoning Depth vs. Execution Latency</h3>
              <p className={styles.cardDesc}>
                Complex analytical tasks like contract review or multi-step database reasoning benefit from frontier models (e.g., Claude 3.5 Sonnet, GPT-4o). High-throughput tasks like classification, routing, or text tagging run 5x faster and 90% cheaper on lightweight models (e.g., Claude 3.5 Haiku, GPT-4o-mini).
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardNumber}>EVALUATION FACTOR 02</div>
              <h3 className={styles.cardTitle}>Structured Output Reliability</h3>
              <p className={styles.cardDesc}>
                Business software requires deterministic, machine-readable responses. We prioritize models with native JSON-schema enforcement and function calling guarantees to ensure downstream database ingestion never breaks due to formatting anomalies.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardNumber}>EVALUATION FACTOR 03</div>
              <h3 className={styles.cardTitle}>Context Window & Token Economics</h3>
              <p className={styles.cardDesc}>
                Processing hundreds of pages of documentation requires massive context windows (such as Gemini 1.5 Pro&apos;s 1M+ tokens or Claude&apos;s 200k tokens), paired with prompt caching strategies that slash recurring token costs by up to 75% on repeated context.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardNumber}>EVALUATION FACTOR 04</div>
              <h3 className={styles.cardTitle}>Data Privacy & Cloud Residency</h3>
              <p className={styles.cardDesc}>
                For enterprises with strict data sovereignty mandates, we implement commercial zero-data-retention API endpoints or deploy self-hosted open-weight models (such as Llama 3.3 or Mistral) inside dedicated cloud virtual private clouds (VPCs).
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardNumber}>EVALUATION FACTOR 05</div>
              <h3 className={styles.cardTitle}>Multi-Provider Architectural Redundancy</h3>
              <p className={styles.cardDesc}>
                Relying exclusively on a single foundation model provider introduces severe operational risk. We build model-agnostic abstraction layers that automatically fail over to secondary providers if the primary API experiences downtime or rate limits.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardNumber}>EVALUATION FACTOR 06</div>
              <h3 className={styles.cardTitle}>RAG vs. Fine-Tuning Decision</h3>
              <p className={styles.cardDesc}>
                We ground models using <Link href="/services/rag-development-services/" className={styles.inlineLink}>RAG development services</Link> for dynamic enterprise facts, policies, and CRM data, reserving model fine-tuning strictly for specialized syntax, formatting, or idiosyncratic domain vocabulary.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09: BUSINESS USE CASES
          ===================================================================== */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Real-World Scenarios</span>
            <h2 className={styles.heading}>
              Practical Custom AI Applications for Businesses
            </h2>
            <p className={styles.subtitle}>
              Here is how specialized custom AI software solves complex operational bottlenecks across different business departments.
            </p>
          </div>

          <div className={styles.grid2}>
            {/* Use Case 1 */}
            <div className={styles.card}>
              <div className={styles.cardNumber}>USE CASE 01</div>
              <h3 className={styles.cardTitle}>AI-Powered CRM Intelligence Application</h3>
              <p className={styles.cardDesc}>
                <strong>Problem:</strong> A high-volume agency receives hundreds of leads across multiple channels. Sales reps waste hours manually qualifying leads, checking CRM history, and logging call notes.
              </p>
              <p className={styles.cardDesc}>
                <strong>Custom Solution:</strong> A web application connected directly to GoHighLevel via API. It summarizes past communication, scores incoming lead intent, generates personalized outreach proposals based on service catalog data, and creates tasks in HighLevel automatically.
              </p>
              <div className={styles.lifecycleOutputs}>
                <span className={styles.outputLabel}>Result:</span> 65% faster speed-to-lead with consistent, high-context sales discovery preparation.
              </div>
            </div>

            {/* Use Case 2 */}
            <div className={styles.card}>
              <div className={styles.cardNumber}>USE CASE 02</div>
              <h3 className={styles.cardTitle}>Enterprise Internal Knowledge Assistant</h3>
              <p className={styles.cardDesc}>
                <strong>Problem:</strong> An engineering consultancy has 15,000 pages of technical specs, past project dossiers, and client SOPs scattered across Google Drive, Notion, and internal network shares.
              </p>
              <p className={styles.cardDesc}>
                <strong>Custom Solution:</strong> A secure internal search and synthesis portal powered by RAG and pgvector. Engineers type natural language queries and receive concise answers with direct, highlighted links back to source PDF passages.
              </p>
              <div className={styles.lifecycleOutputs}>
                <span className={styles.outputLabel}>Result:</span> Eliminates hours of manual search per engineer per week with verified source citation.
              </div>
            </div>

            {/* Use Case 3 */}
            <div className={styles.card}>
              <div className={styles.cardNumber}>USE CASE 03</div>
              <h3 className={styles.cardTitle}>Commercial AI SaaS Minimum Viable Product</h3>
              <p className={styles.cardDesc}>
                <strong>Problem:</strong> A real estate technology startup wants to launch an AI platform that analyzes commercial lease documents and extracts financial liabilities for tenant reps.
              </p>
              <p className={styles.cardDesc}>
                <strong>Custom Solution:</strong> A custom full-stack SaaS platform (Next.js, FastAPI, Stripe) featuring PDF upload, OCR parsing, multi-tier tenant isolation, lease clause comparison, and automated Excel export.
              </p>
              <div className={styles.lifecycleOutputs}>
                <span className={styles.outputLabel}>Result:</span> Shipped from concept to live beta with paying commercial subscribers in 8 weeks.
              </div>
            </div>

            {/* Use Case 4 */}
            <div className={styles.card}>
              <div className={styles.cardNumber}>USE CASE 04</div>
              <h3 className={styles.cardTitle}>Automated Document Processing & Extraction Engine</h3>
              <p className={styles.cardDesc}>
                <strong>Problem:</strong> A logistics firm manually processes thousands of inconsistent freight invoices, bill-of-lading PDFs, and customs forms every week, resulting in manual data entry errors.
              </p>
              <p className={styles.cardDesc}>
                <strong>Custom Solution:</strong> A custom document ingestion microservice that uses layout-aware OCR and structured LLM extraction to validate line items against purchase orders and flag discrepancies for human review.
              </p>
              <div className={styles.lifecycleOutputs}>
                <span className={styles.outputLabel}>Result:</span> 80% reduction in manual data entry time with automated exception routing for edge cases.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: INDUSTRIES AND BUSINESS TYPES
          ===================================================================== */}
      <section className={styles.sectionNormal}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Industry Solutions</span>
            <h2 className={styles.heading}>
              Custom AI Development for Different Business Requirements
            </h2>
            <p className={styles.subtitle}>
              We architect custom AI software tailored to the operational realities, compliance considerations, and technical environments of diverse business models.
            </p>
          </div>

          <div className={styles.grid3}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>SaaS Companies & Startups</h3>
              <p className={styles.cardDesc}>
                Build AI-native features that drive product differentiation and customer retention: intelligent in-app copilots, automated data summarization, natural language query bars, and scalable inference microservices.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Marketing & Growth Agencies</h3>
              <p className={styles.cardDesc}>
                Deploy custom client intake engines, automated competitive analysis dashboards, campaign performance synthesizers, and white-label client portals backed by GoHighLevel CRM.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Real Estate & Property Management</h3>
              <p className={styles.cardDesc}>
                Automate property inquiry triage, lease abstraction, maintenance dispatch routing, and dynamic client scheduling integrated directly with CRM communication workflows.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Professional Services & Legal</h3>
              <p className={styles.cardDesc}>
                Engineer secure document review portals, conflict-checking workflows, matter intake assistants, and internal precedent search tools with strict role-based data isolation.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>E-Commerce & High-Volume Retail</h3>
              <p className={styles.cardDesc}>
                Implement intelligent customer resolution tools, automated return authorization processing, product catalog semantic search, and personalized re-engagement workflows.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Multi-Location & Franchise Networks</h3>
              <p className={styles.cardDesc}>
                Centralize operational SOP search across hundreds of franchise locations, automate regional lead routing, and standardize customer communication quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11: SPECIALIZED AI CAPABILITIES
          ===================================================================== */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Ecosystem Synergies</span>
            <h2 className={styles.heading}>
              AI Capabilities That Can Power Custom Applications
            </h2>
            <p className={styles.subtitle}>
              Custom AI applications often combine multiple specialized artificial intelligence technologies into one cohesive software architecture. Here is how our specialized services interconnect.
            </p>
          </div>

          <div className={styles.grid3}>
            <div className={styles.card}>
              <div className={styles.cardBadge}>Reasoning</div>
              <h3 className={styles.cardTitle}>Autonomous AI Agents</h3>
              <p className={styles.cardDesc}>
                Provide applications with goal-oriented reasoning, multi-step tool execution, and dynamic planning capabilities. Learn more about our dedicated <Link href="/services/ai-agent-development-services/" className={styles.inlineLink}>AI agent development services</Link>.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardBadge}>Dialogue</div>
              <h3 className={styles.cardTitle}>Conversational AI Interfaces</h3>
              <p className={styles.cardDesc}>
                Frontline customer interaction and conversational booking dialogues integrated into web applications. Explore our specialized <Link href="/services/ai-chatbot-development-services/" className={styles.inlineLink}>AI chatbot development services</Link>.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardBadge}>Retrieval</div>
              <h3 className={styles.cardTitle}>Retrieval-Augmented Generation</h3>
              <p className={styles.cardDesc}>
                Ground applications in approved company documentation with vector search and citations. See our <Link href="/services/rag-development-services/" className={styles.inlineLink}>RAG development services</Link> for detailed architectural specifications.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardBadge}>Connectivity</div>
              <h3 className={styles.cardTitle}>AI Model & API Integration</h3>
              <p className={styles.cardDesc}>
                Connect foundation models to legacy databases, CRMs, and third-party SaaS platforms via reliable middleware. Visit our <Link href="/services/ai-integration-services/" className={styles.inlineLink}>AI integration services</Link>.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardBadge}>Operations</div>
              <h3 className={styles.cardTitle}>AI Automation Services</h3>
              <p className={styles.cardDesc}>
                Intelligent business process automation for document parsing, lead triage, and unstructured data extraction. Learn more about <Link href="/services/ai-automation-services/" className={styles.inlineLink}>AI automation services</Link>.
              </p>
            </div>

            <div className={styles.card}>
              <div className={styles.cardBadge}>Strategy</div>
              <h3 className={styles.cardTitle}>AI Strategy & Consulting</h3>
              <p className={styles.cardDesc}>
                Prioritize development initiatives, conduct technical feasibility assessments, and build practical ROI models. Explore our <Link href="/services/ai-consulting-services/" className={styles.inlineLink}>AI consulting services</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12: DEVELOPMENT PROCESS
          ===================================================================== */}
      <section className={styles.sectionNormal}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Methodology</span>
            <h2 className={styles.heading}>Our Custom AI Development Process</h2>
            <p className={styles.subtitle}>
              A disciplined, transparent 8-stage software engineering process ensures technical precision, budget predictability, and alignment with your business requirements from day one.
            </p>
          </div>

          <div className={styles.lifecycleGrid}>
            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 01</span>
                <span className={styles.lifecycleTimeline}>Discovery</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Business Discovery & Requirements</h3>
              <p className={styles.lifecycleDesc}>
                We analyze your business objectives, interview operational stakeholders, review existing systems, and define explicit success criteria and functional requirements.
              </p>
            </div>

            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 02</span>
                <span className={styles.lifecycleTimeline}>Architecture</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Technical Feasibility & Architecture</h3>
              <p className={styles.lifecycleDesc}>
                We design system architecture diagrams, database schemas, API interaction contracts, security boundaries, and model selection matrices before writing production code.
              </p>
            </div>

            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 03</span>
                <span className={styles.lifecycleTimeline}>Stack Selection</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Data, Model & Technology Selection</h3>
              <p className={styles.lifecycleDesc}>
                We select optimal foundation models, embedding endpoints, vector stores, and backend frameworks based on reasoning complexity, latency, and token budget targets.
              </p>
            </div>

            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 04</span>
                <span className={styles.lifecycleTimeline}>Prototype</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Prototype & Core Engine Build</h3>
              <p className={styles.lifecycleDesc}>
                We engineer the core AI inference and context retrieval pipeline in an isolated test environment, validating prompt efficiency and structured JSON output accuracy.
              </p>
            </div>

            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 05</span>
                <span className={styles.lifecycleTimeline}>Full Development</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Application Development & Integration</h3>
              <p className={styles.lifecycleDesc}>
                We build the responsive Next.js frontend, backend microservices, database storage layers, authentication systems, and third-party CRM webhooks.
              </p>
            </div>

            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 06</span>
                <span className={styles.lifecycleTimeline}>Testing & Eval</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Testing, Evaluation & Security Audit</h3>
              <p className={styles.lifecycleDesc}>
                We run automated evaluation suites testing factual accuracy, prompt injection defense, edge-case failure handling, and end-to-end API integration stability.
              </p>
            </div>

            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 07</span>
                <span className={styles.lifecycleTimeline}>Deployment</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Deployment, Documentation & Handoff</h3>
              <p className={styles.lifecycleDesc}>
                We deploy the application to your production cloud environment, establish CI/CD pipelines, deliver complete architecture documentation, and transfer source code.
              </p>
            </div>

            <div className={styles.lifecycleCard}>
              <div className={styles.lifecycleHeader}>
                <span className={styles.lifecycleStage}>Stage 08</span>
                <span className={styles.lifecycleTimeline}>Operations</span>
              </div>
              <h3 className={styles.lifecycleTitle}>Monitoring & Continuous Optimization</h3>
              <p className={styles.lifecycleDesc}>
                We provide telemetry dashboards tracking token consumption, latency, error rates, and model performance, with ongoing retainer support for continuous improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 13: PROJECT DELIVERABLES
          ===================================================================== */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Transparent Scope</span>
            <h2 className={styles.heading}>
              What You Receive From a Custom AI Development Project
            </h2>
            <p className={styles.subtitle}>
              We deliver complete, production-grade software assets with full transparency. Here are the core deliverables included in our custom engineering engagements.
            </p>
          </div>

          <div className={styles.grid3}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Complete Working Software</h3>
              <p className={styles.cardDesc}>
                Production-ready web application and backend microservices deployed in your cloud environment, fully configured with authentication, database connections, and operational workflows.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Clean Source Code & Blueprints</h3>
              <p className={styles.cardDesc}>
                Well-documented, modular TypeScript, Python, and SQL codebases delivered via private Git repositories, with comprehensive README documentation and deployment scripts.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>API & Integration Contracts</h3>
              <p className={styles.cardDesc}>
                Detailed OpenAPI / Swagger documentation specifying all endpoints, request schemas, authentication requirements, and webhook payloads for easy third-party connectivity.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Automated Eval Suites</h3>
              <p className={styles.cardDesc}>
                Custom evaluation datasets and test scripts that benchmark model output accuracy, JSON schema validity, and latency, allowing you to regression-test future model upgrades safely.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Security & Access Architecture</h3>
              <p className={styles.cardDesc}>
                Role-based access control configurations, encrypted secrets management setup, PII redaction rules, and prompt boundary guardrails that protect sensitive business records.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Operational SOPs & Telemetry</h3>
              <p className={styles.cardDesc}>
                Step-by-step administrator documentation, disaster recovery guidelines, and telemetry monitoring dashboards for tracking token expenses and system uptime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 14: AI SOFTWARE TESTING AND EVALUATION
          ===================================================================== */}
      <section className={styles.sectionNormal}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Quality Assurance</span>
            <h2 className={styles.heading}>How Custom AI Applications Are Tested</h2>
            <p className={styles.subtitle}>
              Because large language models generate probabilistic outputs, testing custom AI applications requires combining traditional deterministic software testing with specialized AI evaluation benchmarking.
            </p>
          </div>

          <div className={styles.grid2}>
            <div className={styles.card}>
              <div className={styles.cardNumber}>TRACK 01: SOFTWARE TESTING</div>
              <h3 className={styles.cardTitle}>Deterministic Software Quality Assurance</h3>
              <p className={styles.cardDesc}>
                We test the conventional software layers of your application using industry-standard engineering practices:
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>Unit Testing:</strong> Verifying business logic, calculations, and data transformation functions.</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>API Integration Testing:</strong> Ensuring backend endpoints communicate reliably with GoHighLevel and external databases.</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>Authentication & RBAC Tests:</strong> Confirming unauthorized users cannot access restricted resources.</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>Load & Stress Testing:</strong> Validating that the application remains responsive under concurrent user traffic.</li>
              </ul>
            </div>

            <div className={styles.card}>
              <div className={styles.cardNumber}>TRACK 02: AI EVALUATION</div>
              <h3 className={styles.cardTitle}>AI-Specific Evaluation & Guardrail Benchmarking</h3>
              <p className={styles.cardDesc}>
                We score probabilistic model responses against curated benchmark datasets to maintain high factual reliability:
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>Factual Groundedness:</strong> Measuring whether model answers are supported strictly by retrieved business context.</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>JSON Schema Compliance:</strong> Validating that 100% of structured model responses match strict Pydantic/Zod schemas.</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>Adversarial & Injection Testing:</strong> Ensuring system boundary prompts resist malicious user manipulation attempts.</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>Human Escalation Verification:</strong> Confirming that edge-case queries route to human staff when confidence is low.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 15: SECURITY, PRIVACY, AND RELIABILITY
          ===================================================================== */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Enterprise Governance</span>
            <h2 className={styles.heading}>
              Security and Reliability in Custom AI Development
            </h2>
            <p className={styles.subtitle}>
              Prompt instructions alone do not secure an application. We engineer defense-in-depth security architectures that treat model outputs and user inputs as untrusted data.
            </p>
          </div>

          <div className={styles.grid3}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Least-Privilege RBAC</h3>
              <p className={styles.cardDesc}>
                Role-based access control enforced at the database and application gateway layer. Users only retrieve and manipulate data explicitly authorized for their credential level.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Encrypted Secrets Vaulting</h3>
              <p className={styles.cardDesc}>
                API keys, database credentials, and cryptographic tokens are never stored in client code or Git repositories. We manage secrets via cloud vaulting systems with automated rotation.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>PII Redaction & Sanitization</h3>
              <p className={styles.cardDesc}>
                Sensitive personal information (SSNs, credit card numbers, confidential health notes) is scrubbed or tokenized before context is dispatched to foundation model endpoints.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Deterministic Output Guardrails</h3>
              <p className={styles.cardDesc}>
                Every AI response passes through validation schemas before being displayed to users or executed against external APIs, preventing malformed data from corrupting databases.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Human Approval for High-Risk Actions</h3>
              <p className={styles.cardDesc}>
                Irreversible operational actions (such as issuing financial refunds, deleting records, or signing contracts) require explicit human sign-off via an administrative queue.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Rate Limiting & Cost Governance</h3>
              <p className={styles.cardDesc}>
                Per-user and per-organization request quotas prevent denial-of-service abuse and enforce strict token spending caps, protecting businesses against unexpected API billing spikes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 16: TECHNOLOGY STACK
          ===================================================================== */}
      <section className={styles.sectionNormal}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Production Stack</span>
            <h2 className={styles.heading}>Technologies Used in Custom AI Development</h2>
            <p className={styles.subtitle}>
              We build on proven, enterprise-grade open-source frameworks and modern cloud infrastructure designed for reliability, scalability, and maintainability.
            </p>
          </div>

          <div className={styles.grid4}>
            <div className={styles.card}>
              <div className={styles.cardBadge}>Frontend</div>
              <h3 className={styles.cardTitle}>User Interfaces</h3>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}>• Next.js / React</li>
                <li className={styles.cardItem}>• TypeScript</li>
                <li className={styles.cardItem}>• Tailwind CSS</li>
                <li className={styles.cardItem}>• WebSocket Streaming</li>
              </ul>
            </div>

            <div className={styles.card}>
              <div className={styles.cardBadge}>Backend</div>
              <h3 className={styles.cardTitle}>Backend Services</h3>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}>• Python / FastAPI</li>
                <li className={styles.cardItem}>• Node.js / TypeScript</li>
                <li className={styles.cardItem}>• Redis Caching</li>
                <li className={styles.cardItem}>• Docker Containers</li>
              </ul>
            </div>

            <div className={styles.card}>
              <div className={styles.cardBadge}>AI Engines</div>
              <h3 className={styles.cardTitle}>AI Orchestration</h3>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}>• LangChain & LangGraph</li>
                <li className={styles.cardItem}>• LlamaIndex</li>
                <li className={styles.cardItem}>• OpenAI / Claude / Gemini</li>
                <li className={styles.cardItem}>• Pydantic / Zod Schemas</li>
              </ul>
            </div>

            <div className={styles.card}>
              <div className={styles.cardBadge}>Data & Cloud</div>
              <h3 className={styles.cardTitle}>Databases & Cloud</h3>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}>• PostgreSQL / pgvector</li>
                <li className={styles.cardItem}>• Pinecone / Qdrant</li>
                <li className={styles.cardItem}>• AWS / Google Cloud</li>
                <li className={styles.cardItem}>• GoHighLevel API Connectors</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 17: DEPLOYMENT AND MAINTENANCE
          ===================================================================== */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Post-Launch Lifecycle</span>
            <h2 className={styles.heading}>
              AI Application Deployment, Monitoring, and Maintenance
            </h2>
            <p className={styles.subtitle}>
              Deploying an AI application is the beginning of its operational lifecycle. Because foundation models and external APIs evolve rapidly, proactive monitoring and maintenance are essential for long-term reliability.
            </p>
          </div>

          <div className={styles.grid3}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Telemetry & Cost Tracking</h3>
              <p className={styles.cardDesc}>
                Continuous monitoring of inference latency, token consumption per user, API error rates, and infrastructure utilization to prevent performance degradation and cost surprises.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Model Version Management</h3>
              <p className={styles.cardDesc}>
                Foundation model providers deprecate endpoints and update default weights regularly. We manage version transitions smoothly, testing prompt regressions before cutting over traffic.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Knowledge & Data Drift Updates</h3>
              <p className={styles.cardDesc}>
                As company SOPs, service pricing, and CRM workflows change, we ensure retrieval indexes, prompt libraries, and tool schemas are updated to reflect the latest business truth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 18: SOURCE CODE, DATA, AND INTELLECTUAL PROPERTY
          ===================================================================== */}
      <section className={styles.sectionNormal}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Legal Clarity</span>
            <h2 className={styles.heading}>Source Code Ownership and Project Handoff</h2>
            <p className={styles.subtitle}>
              We believe in complete contractual clarity regarding software ownership, intellectual property rights, and code handoff upon project completion.
            </p>
          </div>

          <div className={styles.grid2}>
            <div className={styles.card}>
              <div className={styles.cardNumber}>WHAT YOU OWN</div>
              <h3 className={styles.cardTitle}>Client Ownership & Deliverables</h3>
              <p className={styles.cardDesc}>
                Upon receipt of full payment under our standard professional services agreements:
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>Custom Source Code:</strong> You own the custom application code, API handlers, database schemas, and frontend interfaces written for your project.</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>Proprietary Prompt Libraries:</strong> All custom prompt templates, system instructions, and schema definitions belong entirely to you.</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>Proprietary Business Data:</strong> Your customer records, training datasets, and indexed knowledge embeddings remain 100% your confidential property.</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>✓</span> <strong>Direct Cloud Deployment:</strong> Applications are deployed into your own cloud accounts (AWS, GCP, Supabase, Vercel), ensuring you control the infrastructure.</li>
              </ul>
            </div>

            <div className={styles.card}>
              <div className={styles.cardNumber}>THIRD-PARTY DEPENDENCIES</div>
              <h3 className={styles.cardTitle}>Third-Party & Open-Source Terms</h3>
              <p className={styles.cardDesc}>
                To build modern software efficiently, applications utilize proven third-party components that remain subject to standard licensing:
              </p>
              <ul className={styles.cardList}>
                <li className={styles.cardItem}><span className={styles.checkIcon}>•</span> <strong>Open-Source Libraries:</strong> Frameworks such as Next.js, FastAPI, and LangChain are governed by standard MIT or Apache open-source licenses.</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>•</span> <strong>Foundation Model APIs:</strong> Commercial model endpoints (OpenAI, Anthropic, Google) are governed by provider commercial terms and usage policies.</li>
                <li className={styles.cardItem}><span className={styles.checkIcon}>•</span> <strong>Hosting & Database Accounts:</strong> Third-party cloud infrastructure accounts are held directly in your name with direct billing.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 19: CUSTOM AI DEVELOPMENT COST
          ===================================================================== */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Investment Framework</span>
            <h2 className={styles.heading}>How Much Does Custom AI Development Cost?</h2>
            <p className={styles.subtitle}>
              Custom AI development costs depend on project scope, user interface complexity, backend architecture, data integration requirements, and security specifications. Here is an honest, scope-based breakdown.
            </p>
          </div>

          <div className={styles.grid3}>
            {/* Tier 1 */}
            <div className={styles.tierCard}>
              <span className={styles.tierBadge}>Fast Validation</span>
              <h3 className={styles.tierName}>Proof of Concept / Prototype</h3>
              <p className={styles.tierDesc}>
                Focused technical prototype designed to validate model feasibility, core reasoning accuracy, and prompt workflows before larger engineering commitments.
              </p>
              <div className={styles.tierPrice}>$5,000 – $10,000</div>
              <div className={styles.tierDuration}>Typical Timeline: 2 to 4 Weeks</div>
              <ul className={styles.tierList}>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Technical feasibility audit</li>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Core AI pipeline & prompt engineering</li>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Basic test interface for internal review</li>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Evaluation report on accuracy & latency</li>
              </ul>
              <Link href={siteConfig.links.calendly} className={`${styles.tierBtn} ${styles.tierBtnSecondary}`}>
                Book a PoC Consultation
              </Link>
            </div>

            {/* Tier 2 */}
            <div className={`${styles.tierCard} ${styles.tierFeatured}`}>
              <span className={styles.tierBadge}>Most Popular</span>
              <h3 className={styles.tierName}>Production AI MVP / Tool</h3>
              <p className={styles.tierDesc}>
                Complete, production-ready web application or operational copilot with user authentication, custom database connections, and GoHighLevel CRM integration.
              </p>
              <div className={styles.tierPrice}>$12,000 – $25,000</div>
              <div className={styles.tierDuration}>Typical Timeline: 6 to 10 Weeks</div>
              <ul className={styles.tierList}>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Full-stack responsive Next.js frontend</li>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> FastAPI / Node.js backend microservices</li>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> RAG vector store or CRM integration</li>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Role-based access & security guardrails</li>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Complete source code handoff & documentation</li>
              </ul>
              <Link href={siteConfig.links.calendly} className={`${styles.tierBtn} ${styles.tierBtnPrimary}`}>
                Discuss Your MVP Project
              </Link>
            </div>

            {/* Tier 3 */}
            <div className={styles.tierCard}>
              <span className={styles.tierBadge}>Enterprise Scale</span>
              <h3 className={styles.tierName}>Enterprise AI Platform</h3>
              <p className={styles.tierDesc}>
                Comprehensive multi-tenant SaaS platform or multi-system enterprise automation engine with advanced multi-model routing, RBAC, and telemetry.
              </p>
              <div className={styles.tierPrice}>$30,000+</div>
              <div className={styles.tierDuration}>Typical Timeline: 12 to 16 Weeks</div>
              <ul className={styles.tierList}>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Multi-tenant architecture & Stripe billing</li>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Complex multi-agent workflow orchestration</li>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Enterprise ERP, CRM & database integrations</li>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Dedicated cloud VPC deployment & CI/CD</li>
                <li className={styles.tierItem}><span className={styles.checkIcon}>✓</span> Ongoing retainer support & telemetry</li>
              </ul>
              <Link href={siteConfig.links.calendly} className={`${styles.tierBtn} ${styles.tierBtnSecondary}`}>
                Schedule Enterprise Scoping
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 20: TRUST AND COMPANY DIFFERENTIATION
          ===================================================================== */}
      <section className={styles.sectionNormal}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Why GHLVertex</span>
            <h2 className={styles.heading}>
              Why Choose GHLVertex as Your Custom AI Development Company?
            </h2>
            <p className={styles.subtitle}>
              We are full-stack software engineers and automation specialists, not generic prompt wrappers. Here is how we deliver lasting technical value for our clients.
            </p>
          </div>

          <div className={styles.grid3}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Full-Stack Engineering Rigor</h3>
              <p className={styles.cardDesc}>
                We build real software: typed codebases, relational databases, clean REST/WebSocket APIs, and scalable cloud architectures designed for maintainability and long-term uptime.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Deep GoHighLevel Mastery</h3>
              <p className={styles.cardDesc}>
                Unlike conventional dev agencies that treat CRMs as an afterthought, we specialize in high-impact GoHighLevel integrations, custom webhooks, and agency-scale automation.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Evaluation-Driven Development</h3>
              <p className={styles.cardDesc}>
                We don&apos;t rely on subjective impressions. We engineer automated evaluation suites that measure factual accuracy, schema compliance, and latency against explicit acceptance criteria.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Security by Design</h3>
              <p className={styles.cardDesc}>
                We treat model outputs and user inputs as untrusted. Strict validation schemas, least-privilege tokens, encrypted vaulting, and human approval queues protect your business.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Transparent Code Ownership</h3>
              <p className={styles.cardDesc}>
                You retain ownership of custom application source code, schemas, and architecture blueprints upon full payment. Zero proprietary lock-in, zero hostage code.
              </p>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Implementation-First Advisory</h3>
              <p className={styles.cardDesc}>
                We provide honest technological recommendations. If an off-the-shelf tool or deterministic rule is faster and cheaper, we will advise it over custom engineering every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 21: RELATED SERVICES
          ===================================================================== */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Connected Services</span>
            <h2 className={styles.heading}>
              Explore Our Specialized AI Development Services
            </h2>
            <p className={styles.subtitle}>
              GHLVertex offers specialized engineering and consulting across the entire artificial intelligence and CRM ecosystem.
            </p>
          </div>

          <div className={styles.grid3}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>AI Consulting Services</h3>
              <p className={styles.cardDesc}>
                Strategic readiness audits, technology evaluation, and implementation roadmaps before coding begins.
              </p>
              <Link href="/services/ai-consulting-services/" className={styles.inlineLink}>
                Learn about AI Consulting →
              </Link>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>AI Agent Development</h3>
              <p className={styles.cardDesc}>
                Autonomous, goal-directed agents capable of persistent memory, planning, and multi-step tool execution.
              </p>
              <Link href="/services/ai-agent-development-services/" className={styles.inlineLink}>
                Explore AI Agents →
              </Link>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>RAG Development Services</h3>
              <p className={styles.cardDesc}>
                Production knowledge retrieval architectures connecting LLMs with private business documentation.
              </p>
              <Link href="/services/rag-development-services/" className={styles.inlineLink}>
                View RAG Solutions →
              </Link>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>AI Integration Services</h3>
              <p className={styles.cardDesc}>
                Middleware, webhooks, and API connectors linking AI models to CRMs, ERPs, and business databases.
              </p>
              <Link href="/services/ai-integration-services/" className={styles.inlineLink}>
                See Integration Services →
              </Link>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>AI Chatbot Development</h3>
              <p className={styles.cardDesc}>
                Conversational interfaces engineered for appointment scheduling, customer intake, and support deflection.
              </p>
              <Link href="/services/ai-chatbot-development-services/" className={styles.inlineLink}>
                Review AI Chatbots →
              </Link>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Workflow Automation Services</h3>
              <p className={styles.cardDesc}>
                Deterministic trigger-and-action business logic in GoHighLevel, Zapier, and Make for routine workflows.
              </p>
              <Link href="/services/workflow-automation-services/" className={styles.inlineLink}>
                Explore Workflows →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 22: FREQUENTLY ASKED QUESTIONS
          ===================================================================== */}
      <section className={styles.sectionNormal}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.eyebrow}>Common Questions</span>
            <h2 className={styles.heading}>
              Frequently Asked Questions About Custom AI Development
            </h2>
            <p className={styles.subtitle}>
              Direct, transparent answers regarding custom AI software engineering, project timelines, costs, and data governance.
            </p>
          </div>

          <div style={{ maxWidth: "860px", margin: "0 auto" }}>
            {faqs.map((faq, index) => (
              <div
                key={index}
                style={{
                  background: "#ffffff",
                  border: "1px solid var(--border-subtle, #e8eef6)",
                  borderRadius: "10px",
                  padding: "1.5rem 1.75rem",
                  marginBottom: "1rem",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "var(--text-main, #0f172a)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {faq.question}
                </h3>
                <p
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.65,
                    color: "var(--text-secondary, #334155)",
                    margin: 0,
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 23: FINAL CONVERSION BANNER
          ===================================================================== */}
      <section className="container">
        <div className={styles.ctaBanner}>
          <h2 className={styles.ctaHeading}>
            Ready to Build Your Custom AI Application?
          </h2>
          <p className={styles.ctaText}>
            Schedule a technical discovery consultation with an AI software architect. We will review your operational requirements, evaluate technical feasibility, and outline a realistic development roadmap for your custom AI solution.
          </p>
          <div className={styles.ctaButtonGroup}>
            <Link href={siteConfig.links.calendly} className={styles.primaryBtn}>
              Book a Custom AI Consultation
            </Link>
            <Link href="/contact/" className={styles.secondaryBtn}>
              Discuss Your AI Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
