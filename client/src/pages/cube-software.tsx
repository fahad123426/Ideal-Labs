import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero } from "@/components/landing/page-hero";
import { SectionBlock } from "@/components/landing/section-block";
import { ContentCardGrid } from "@/components/landing/content-card-grid";
import { PipelineFlow } from "@/components/landing/pipeline-flow";
import { CtaBanner } from "@/components/landing/cta-banner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  Code2,
  Globe,
  Smartphone,
  Bot,
  Rocket,
  Wrench,
  BarChart3,
  ClipboardList,
  Palette,
  TestTube2,
  Cloud,
  CheckCircle2,
  Users,
  Building2,
  GraduationCap,
  Leaf,
  Heart,
  BookOpen,
  Search,
  Zap,
} from "lucide-react";

const services = [
  { title: "Custom Software Development", description: "Purpose-built software according to client requirements.", icon: Code2 },
  { title: "Web Application Development", description: "Responsive portals, dashboards, management systems, and business platforms.", icon: Globe },
  { title: "Mobile Application Development", description: "User-friendly Android, iOS, and cross-platform solutions where applicable.", icon: Smartphone },
  { title: "AI-Enabled Software", description: "Applications using AI, Generative AI, intelligent agents, analytics, and automation.", icon: Bot },
  { title: "MVP Development", description: "Rapid development of working minimum viable products for testing and investment.", icon: Rocket },
  { title: "Product Engineering", description: "Product planning, architecture, development, testing, release, and enhancement.", icon: Wrench },
  { title: "Business Automation", description: "Digitization of manual workflows, reporting, communication, and decision-making.", icon: Zap },
  { title: "Data and Dashboard Solutions", description: "Data management, analytics, visualization, reporting, and executive dashboards.", icon: BarChart3 },
  { title: "Software Project Management", description: "Agile and predictive planning, sprint management, documentation, and quality control.", icon: ClipboardList },
  { title: "UI/UX Design", description: "User research, wireframes, prototypes, interface design, and usability improvement.", icon: Palette },
  { title: "Testing and Quality Assurance", description: "Functional, usability, performance, security, and acceptance testing.", icon: TestTube2 },
  { title: "Deployment and Maintenance", description: "Hosting, release management, technical support, updates, and monitoring.", icon: Cloud },
];

const developmentStages = [
  "Discover",
  "Define",
  "Design",
  "Develop",
  "Test",
  "Deploy",
  "Support",
];

const portfolioItems = [
  { name: "IDEAL Labs Website", status: "In development", type: "Research platform" },
  { name: "IDEAL-Q Lab Website", status: "In development", type: "Research platform" },
  { name: "AI Agents Environment", status: "Internal initiative", type: "AI platform" },
  { name: "Summer Development Programme Projects", status: "Ongoing", type: "Student MVPs" },
  { name: "Intelligent Dashboards", status: "Various stages", type: "Analytics" },
];

const engagementModels = [
  "Complete software project",
  "MVP development",
  "Dedicated development team",
  "Research prototype development",
  "Technical consultancy",
  "Product enhancement",
  "Maintenance and support",
  "Joint product development",
  "Student-to-industry development programme",
  "Long-term technology partnership",
];

const whyChoose = [
  "Research-backed development",
  "Experienced software project leadership",
  "Academia–industry access",
  "Skilled student and professional talent pool",
  "Agile and structured development",
  "Clear documentation",
  "MVP-to-product capability",
  "AI and emerging-technology expertise",
  "Long-term technical support",
  "Focus on business and user outcomes",
];

export default function CubeSoftware() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <PageHero
        logo="/cube-software-logo.png"
        logoAlt="Cube Software"
        logoWrapperClassName="w-48 h-48 sm:w-52 sm:h-52 mb-6 rounded-full bg-white/10 flex items-center justify-center p-5 sm:p-6"
        logoClassName="max-w-full max-h-full object-contain"
        badge="Cube Software (SMC-Pvt.) Ltd."
        title="From Ideas and Research to Scalable Software Products"
        description="Cube Software develops reliable, user-centred, and market-ready digital solutions by combining software engineering, project management, artificial intelligence, and business understanding."
        gradientClass="bg-gradient-to-br from-[hsl(200,45%,22%)] via-[var(--uet-navy)] to-[hsl(216,55%,28%)]"
        buttons={[
          { label: "Explore Our Services", onClick: () => scrollTo("services") },
          { label: "View Our Work", onClick: () => scrollTo("portfolio"), variant: "outline" },
          { label: "Start a Project", onClick: () => scrollTo("contact"), variant: "outline" },
        ]}
      >
        <div className="hidden lg:block">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="grid grid-cols-2 gap-4 text-center">
              {["Web & Mobile", "AI Products", "Dashboards", "Cloud Deploy"].map((label) => (
                <div key={label} className="bg-white/10 rounded-lg p-4">
                  <p className="font-semibold text-uet-gold text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageHero>

      <SectionBlock
        id="about"
        title="About Cube Software"
        subtitle="Commercial software development and product engineering — independent of UET Lahore departments"
        className="py-16 bg-white"
      >
        <div className="max-w-4xl mx-auto text-gray-600 text-lg leading-relaxed space-y-4">
          <p>
            Cube Software is the commercial layer that understands client problems, designs practical solutions,
            builds MVPs, tests and validates systems, deploys applications, and maintains products — including converting
            selected research ideas into usable software.
          </p>
          <p className="text-sm text-gray-500">
            Part of the wider ecosystem with{" "}
            <Link href="/ideal-labs" className="text-[var(--uet-navy)] font-medium hover:underline">
              IDEAL Labs
            </Link>{" "}
            and{" "}
            <Link href="/ideal-q" className="text-[var(--uet-navy)] font-medium hover:underline">
              IDEAL-Q Lab
            </Link>
            , but operated as a separate commercial entity.
          </p>
        </div>
      </SectionBlock>

      <SectionBlock title="Leadership" className="py-16 bg-gray-50">
        <Card className="max-w-xl mx-auto card-hover">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-[var(--uet-navy)] rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="text-white w-8 h-8" />
            </div>
            <h3 className="font-bold uet-navy text-lg">Dr. Syed Khaldoon Khurshid</h3>
            <p className="text-gray-600 text-sm mt-2">Project Manager (Oct 2012 – Oct 2018)</p>
            <p className="text-gray-600 text-sm">Chief Operating Officer (Oct 2018 – Present)</p>
            <p className="text-gray-500 text-sm mt-4">
              Software project leadership, operations, client delivery, and business growth.
            </p>
          </CardContent>
        </Card>
      </SectionBlock>

      <SectionBlock
        id="services"
        title="Software Services"
        subtitle="End-to-end product engineering for education, healthcare, sustainability, and intelligent systems"
        className="py-16 bg-white"
      >
        <ContentCardGrid items={services} columns={3} />
      </SectionBlock>

      <SectionBlock title="Industries Served" className="py-16 bg-gray-50">
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {[
            { label: "Education", icon: GraduationCap },
            { label: "Healthcare", icon: Heart },
            { label: "Research & Development", icon: BookOpen },
            { label: "Sustainability", icon: Leaf },
            { label: "Smart Energy", icon: Zap },
            { label: "Knowledge & Search", icon: Search },
            { label: "AI & Automation", icon: Bot },
            { label: "Professional Services", icon: Building2 },
          ].map(({ label, icon: Icon }) => (
            <Badge key={label} variant="secondary" className="px-4 py-2 flex items-center gap-2">
              <Icon className="w-4 h-4" />
              {label}
            </Badge>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock title="Development Process" className="py-16 bg-white">
        <PipelineFlow steps={developmentStages} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mt-10 text-sm text-gray-600">
          {[
            { stage: "Discover", detail: "Understand the business problem, users, budget, and outcomes." },
            { stage: "Define", detail: "Requirements, scope, product roadmap, and MVP." },
            { stage: "Design", detail: "Architecture, database, workflows, wireframes, and UI." },
            { stage: "Develop", detail: "Build in controlled iterations or sprints." },
            { stage: "Test", detail: "Functional, usability, performance, and acceptance testing." },
            { stage: "Deploy", detail: "Release on approved infrastructure." },
            { stage: "Support", detail: "Maintenance, updates, monitoring, and enhancements." },
          ].map((item) => (
            <div key={item.stage} className="bg-gray-50 rounded-lg p-4">
              <strong className="uet-navy">{item.stage}:</strong> {item.detail}
            </div>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock
        id="portfolio"
        title="Products & Portfolio"
        subtitle="Internal and approved initiatives — student work shown only when formally validated"
        className="py-16 bg-gray-50"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item) => (
            <Card key={item.name} className="card-hover">
              <CardContent className="p-6">
                <h3 className="font-bold uet-navy mb-2">{item.name}</h3>
                <p className="text-sm text-gray-500 mb-1">{item.type}</p>
                <Badge variant="outline">{item.status}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock title="Research-to-Software Bridge" className="py-16 bg-white">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
          {[
            {
              title: "IDEAL Labs",
              body: "Generates multidisciplinary research, innovation, prototypes, student talent, and industry relationships.",
              href: "/ideal-labs",
            },
            {
              title: "IDEAL-Q Lab",
              body: "Develops specialized QIR and quantum-inspired research frameworks.",
              href: "/ideal-q",
            },
            {
              title: "Cube Software",
              body: "Transforms validated concepts into software prototypes, products, and client-ready solutions.",
              href: "/cube-software",
            },
          ].map((entity) => (
            <Card key={entity.title} className="card-hover">
              <CardContent className="p-6">
                <h3 className="font-bold uet-navy mb-2">{entity.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{entity.body}</p>
                {entity.href !== "/cube-software" && (
                  <Link href={entity.href} className="text-[var(--uet-teal)] text-sm font-medium hover:underline">
                    Learn more →
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
        <PipelineFlow
          steps={[
            "Research",
            "Validation",
            "Product Design",
            "Software Development",
            "Deployment",
            "Commercial Growth",
          ]}
        />
      </SectionBlock>

      <SectionBlock title="Engagement Models" className="py-16 bg-gray-50">
        <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
          {engagementModels.map((model) => (
            <div key={model} className="flex items-start gap-2 bg-white rounded-lg p-4 shadow-sm">
              <CheckCircle2 className="w-5 h-5 text-[var(--uet-teal)] shrink-0 mt-0.5" />
              <span className="text-gray-700 text-sm">{model}</span>
            </div>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock title="Why Choose Cube Software?" className="py-16 bg-white">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {whyChoose.map((point) => (
            <div key={point} className="flex items-center gap-3 bg-gray-50 rounded-lg p-4">
              <CheckCircle2 className="w-5 h-5 text-[var(--uet-navy)] shrink-0" />
              <span className="text-gray-700 text-sm">{point}</span>
            </div>
          ))}
        </div>
      </SectionBlock>

      <div id="contact">
        <CtaBanner
          title="Start Your Project"
          description="Share your requirements and we'll respond with a consultation pathway."
          buttons={[
            { label: "Request a Consultation", href: "/#contact" },
            { label: "Partner With Cube Software", href: "/#contact" },
            { label: "Contact IDEAL Labs", href: "/#contact" },
          ]}
        />
      </div>

      <Footer />
    </div>
  );
}
