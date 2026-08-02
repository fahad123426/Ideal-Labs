import { Card, CardContent } from "@/components/ui/card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import {
  Brain,
  Database,
  Cog,
  Code,
  Languages,
  Rocket,
  Check,
  Droplet,
  Atom,
  Cpu,
  Zap,
  Hash,
  Shield,
  Lock,
  Settings,
  Layers,
  FileText,
  BarChart2,
  Activity,
  MessageSquare,
  Search,
  BookOpen,
  PieChart,
  ClipboardCheck,
  Mail,
} from "lucide-react";

const researchDomains = [
  {
    icon: Brain,
    title: "Intelligence",
    description: "Artificial Intelligence, Machine Learning, and Cognitive Computing for smarter systems and automation.",
    areas: ["Deep Learning", "Neural Networks", "Computer Vision"],
    gradient: "from-[var(--uet-navy)] to-[var(--uet-teal)]",
  },
  {
    icon: Database,
    title: "Data",
    description: "Data collection, processing, analytics, visualization, and responsible data governance frameworks.",
    areas: ["Big Data Analytics", "Data Visualization", "Data Privacy"],
    gradient: "from-[var(--uet-teal)] to-[var(--uet-gold)]",
  },
  {
    icon: Cog,
    title: "Engineering",
    description: "Systems design, hardware-software integration, and rapid prototyping of digital solutions.",
    areas: ["IoT Systems", "Edge Computing", "Cloud Integration"],
    gradient: "from-[var(--uet-gold)] to-[var(--uet-navy)]",
  },
  {
    icon: Code,
    title: "Algorithms",
    description: "Optimization, computational models, and mathematical foundations for problem-solving at scale.",
    areas: ["Optimization", "Cryptography", "Quantum Computing"],
    gradient: "from-[var(--uet-navy)] to-[var(--uet-gold)]",
  },
  {
    icon: Languages,
    title: "Language",
    description: "Natural Language Processing, multilingual AI, linguistics, and AI-human communication.",
    areas: ["NLP", "Generative AI", "Multilingual Systems"],
    gradient: "from-[var(--uet-teal)] to-[var(--uet-navy)]",
  },
  {
    icon: Rocket,
    title: "Emerging Tech",
    description: "Forward-looking technologies including AR/VR, Blockchain, and Internet of Things.",
    areas: ["AR/VR", "Blockchain", "Quantum Systems"],
    gradient: "from-[var(--uet-gold)] to-[var(--uet-teal)]",
  },
];

const clusters = [
  {
    icon: Droplet,
    title: "Water Intelligence & Sustainability",
    positioning: "Climate-tech · Smart Infrastructure",
    why: "Government funding, UN SDGs, smart cities, ESG compliance",
    core: [
      "Water Resource Management",
      "Smart Water Storage Systems",
      "Water Leakage Detection & Prediction",
      "AI for Flood Forecasting",
      "IoT-Based Water Quality Monitoring",
      "Digital Twins for Water Networks",
      "Energy-Efficient Desalination (AI-assisted)",
    ],
    industry: "WASA, smart cities, agriculture tech, environmental agencies",
    gradient: "from-[var(--uet-teal)] to-[var(--uet-navy)]",
  },
  {
    icon: Atom,
    title: "Quantum Technologies & Engineering",
    positioning: "Deep-tech · Next-gen computing · Strategic national capability",
    why: "High-impact publications, international collaboration, post-doc pipelines",
    core: [
      "Quantum Information Retrieval",
      "Quantum Software Project Management",
      "Quantum Software Engineering",
      "Quantum Teleportation & Communication",
      "Quantum Cyber Security",
      "Quantum Algorithms for Optimisation",
      "Quantum-AI Hybrid Systems",
      "Quantum Simulation for Engineering Systems",
    ],
    industry: "National research labs, defence, high-performance computing centres",
    gradient: "from-[var(--uet-gold)] to-[var(--uet-teal)]",
  },
  {
    icon: Cpu,
    title: "Artificial Intelligence & Intelligent Systems",
    positioning: "Applied AI → Market-ready solutions",
    why: "Output: Deployable products, AI startups, funded prototypes",
    core: [
      "Machine Learning Systems",
      "Explainable AI (XAI)",
      "AI for Decision Support Systems",
      "AI in Healthcare & Bioinformatics",
      "AI for Education & Learning Analytics",
      "AI-Powered Recommendation Engines",
      "Edge AI & Embedded Intelligence",
    ],
    industry: "Healthcare, EdTech, enterprise AI, startups",
    gradient: "from-[var(--uet-navy)] to-[var(--uet-gold)]",
  },
  {
    icon: Zap,
    title: "Generative & Agentic AI",
    positioning: "Cutting-edge · Revenue-generating · Student-friendly innovation",
    why: "Flagship Use: “FYP → Startup → Seed Funding”",
    core: [
      "Generative AI (Text, Image, Video, Code)",
      "Agentic AI Systems (Multi-Agent Workflows)",
      "AI Copilots for Software Engineering",
      "Generative AI for Research Automation",
      "Autonomous AI for Project Management",
      "LLM-based Knowledge Systems",
      "MCP Servers & AI Orchestration Frameworks",
    ],
    industry: "Startups, product teams, research groups",
    gradient: "from-[var(--uet-gold)] to-[var(--uet-teal)]",
  },
  {
    icon: Hash,
    title: "Blockchain, Web3 & Trust Systems",
    positioning: "Trust · Transparency · Decentralisation",
    why: "Industry Fit: FinTechs, regulators, compliance-driven organisations",
    core: [
      "Blockchain Architecture & Design",
      "Smart Contracts & DApps",
      "Blockchain for Supply Chain",
      "Blockchain in Education Credentials",
      "DeFi & FinTech Systems",
      "Secure Distributed Ledgers",
      "Blockchain + AI Hybrid Models",
    ],
    industry: "FinTechs, regulators, enterprise compliance",
    gradient: "from-[var(--uet-teal)] to-[var(--uet-gold)]",
  },
  {
    icon: Shield,
    title: "Ethical, Responsible & Sustainable Tech",
    positioning: "Governance · Policy · AI Ethics",
    why: "Unique Strength: Differentiates IDEAL Labs globally",
    core: [
      "Ethical Issues in Technology",
      "Responsible AI & Fairness",
      "AI Governance & Policy Frameworks",
      "Data Privacy & Compliance (GDPR-style)",
      "Technology & Society Impact Studies",
      "Sustainable Computing & Green AI",
      "Digital Rights & Cyber Ethics",
    ],
    industry: "Policy makers, NGOs, international bodies",
    gradient: "from-[var(--uet-navy)] to-[var(--uet-teal)]",
  },
  {
    icon: Lock,
    title: "Cyber Security & Digital Trust",
    positioning: "Defence-grade research · Industry certifications",
    why: "Focus: Quantum-resistant solutions and AI-driven threat detection",
    core: [
      "Cyber Security Foundations",
      "AI-Driven Threat Detection",
      "Quantum-Resistant Cryptography",
      "Secure Software Engineering",
      "Blockchain Security",
      "Digital Forensics & Incident Response",
      "Zero-Trust Architectures",
    ],
    industry: "Defence, enterprise security, critical infrastructure",
    gradient: "from-[var(--uet-gold)] to-[var(--uet-navy)]",
  },
  {
    icon: Settings,
    title: "Software Engineering & Project Leadership",
    positioning: "Academia → Industry bridge",
    why: "Outcome: Industry-ready graduates + consulting pipelines",
    core: [
      "Software Project Management (AI-assisted)",
      "Agile & Scrum Analytics",
      "DevOps & MLOps Engineering",
      "Software Architecture Decision Systems",
      "AI-Driven Risk & Cost Estimation",
      "Large-Scale System Design",
      "Software Product Engineering",
    ],
    industry: "Industry partners, consulting, product teams",
    gradient: "from-[var(--uet-navy)] to-[var(--uet-gold)]",
  },
  {
    icon: Layers,
    title: "Interdisciplinary Grand-Challenge",
    positioning: "Mega-projects & flagship proposals",
    why: "Optional but powerful: multi-disciplinary flagship projects",
    core: [
      "AI + Quantum + Cyber Security",
      "Water Intelligence + AI + IoT",
      "Generative AI + Education Systems",
      "Smart Cities (Water, Energy, Transport)",
      "National-Scale Decision Support Platforms",
    ],
    industry: "Government, national agencies, large consortiums",
    gradient: "from-[var(--uet-gold)] to-[var(--uet-teal)]",
  },
];

const projects = [
  { icon: FileText, title: "AI-Powered Career Guidance System", description: "Personalized career recommendations using AI-driven assessments and guidance." },
  { icon: BarChart2, title: "Employee Performance Report (ScoreSquad)", description: "Automated employee performance scoring and reporting for teams." },
  { icon: Activity, title: "Mathematical Model Extraction", description: "Extracting mathematical models from data for analysis and simulation." },
  { icon: MessageSquare, title: "LabSync AI", description: "Telegram-based AI assistant that reads messages and coordinates lab tasks." },
  { icon: ClipboardCheck, title: "Smart Resource Management System (LabTrack)", description: "Optimizes resource allocation, inventory tracking, and scheduling." },
  { icon: FileText, title: "IDEAL Assistant", description: "A managing assistant for task completion and streamlined lab communication." },
  { icon: PieChart, title: "AI Budgeting & Expense", description: "AI-powered budgeting and expense tracking tailored for research labs." },
  { icon: Search, title: "ResearchGenie", description: "Identifies unexplored research gaps by scanning domains and literature." },
  { icon: BookOpen, title: "AutoSlide", description: "AI-powered presentation generator for research proposals and slides." },
  { icon: Database, title: "Lab Records Analytics", description: "AI-driven analytics and collaboration on historical lab records." },
  { icon: FileText, title: "Legal Information Bot for Researchers", description: "Provides guidance regarding intellectual property (IP), copyright, plagiarism, and patent registration." },
  { icon: Activity, title: "AI-Based Question Generator from Reasearch gap", description: "Generates research questions automatically from identified gaps." },
  { icon: BarChart2, title: "WorkPulse", description: "Detects active work sessions to help measure productivity and focus." },
  { icon: Mail, title: "Smart Email Automation (Nexus)", description: "Automates email workflows and reporting for lab communications." },
  { icon: Zap, title: "AI Blog Assistant (Milestone Syndicat)", description: "AI-assisted blogging tools for content generation and editing." },
];

export function ResearchSection() {
  const { ref: titleRef, isIntersecting: titleVisible } = useIntersectionObserver();

  return (
    <section id="research" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={titleRef}
          className={`text-center mb-12 transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl lg:text-4xl font-bold uet-navy mb-4" data-testid="research-title">
            Research Domains
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto" data-testid="research-subtitle">
            Exploring the frontiers of technology across five core domains that define the future of intelligent systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {researchDomains.map((domain, index) => (
            <ResearchCard key={domain.title} domain={domain} index={index} />
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-2xl font-bold uet-navy mb-3">Research Clusters</h3>
          <p className="text-gray-600 mb-6 max-w-3xl text-sm">
            Focused interdisciplinary clusters that translate research into impact, startups, and policy influence.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {clusters.map((cluster, idx) => (
              <ClusterCard key={cluster.title} cluster={cluster} index={idx} />
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-2xl font-bold uet-navy mb-3">Projects</h3>
          <p className="text-gray-600 mb-6 max-w-3xl text-sm">Student project highlights showcasing applied research and product-ready prototypes.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {projects.map((project, idx) => (
              <ProjectCard key={project.title} project={project} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ResearchCard({ domain, index }: { domain: typeof researchDomains[0]; index: number }) {
  const { ref, isIntersecting } = useIntersectionObserver();
  const Icon = domain.icon;

  return (
    <Card
      ref={ref}
      className={`card-hover transition-all duration-1000 ${
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      data-testid={`research-card-${domain.title.toLowerCase()}`}
    >
      <CardContent className="p-5">
        <div className={`w-12 h-12 bg-gradient-to-br ${domain.gradient} rounded-lg flex items-center justify-center mb-4`}>
          <Icon className="text-white w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold uet-navy mb-3 leading-snug break-words" data-testid={`domain-title-${domain.title.toLowerCase()}`}>
          {domain.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4" data-testid={`domain-description-${domain.title.toLowerCase()}`}>
          {domain.description}
        </p>
        <ul className="space-y-1.5 text-xs text-gray-700">
          {domain.areas.map((area) => (
            <li key={area} className="flex items-center" data-testid={`domain-area-${area.toLowerCase().replace(/\s+/g, '-')}`}>
              <Check className="text-uet-gold w-3 h-3 mr-1.5" />
              {area}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function ClusterCard({ cluster, index }: { cluster: typeof clusters[0]; index: number }) {
  const { ref, isIntersecting } = useIntersectionObserver();
  const Icon = cluster.icon;

  return (
    <div
      ref={ref}
      className={`group perspective min-h-[280px] transition-all duration-1000 ${
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
      data-testid={`cluster-card-${cluster.title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="relative preserve-3d transition-all duration-700 group-hover:rotate-y-180 min-h-[280px]">
        {/* Front of Card */}
        <Card className="absolute inset-0 backface-hidden">
          <CardContent className="p-4 h-full flex flex-col">
            <div className={`w-10 h-10 bg-gradient-to-br ${cluster.gradient} rounded-md flex items-center justify-center mb-3`}>
              <Icon className="text-white w-5 h-5" />
            </div>
            <h4 className="text-base font-semibold uet-navy mb-1.5 leading-snug">{cluster.title}</h4>
            <div className="text-xs text-gray-500 mb-2 leading-relaxed">{cluster.positioning}</div>
            <p className="text-gray-600 text-xs mb-2 flex-grow leading-relaxed">{cluster.why}</p>
            <div className="text-xs text-gray-400 italic mt-auto pt-2 border-t">
              Hover to see details
            </div>
          </CardContent>
        </Card>

        {/* Back of Card */}
        <Card className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-white to-gray-50">
          <CardContent className="p-4 h-full overflow-y-auto">
            <div className={`w-8 h-8 bg-gradient-to-br ${cluster.gradient} rounded-md flex items-center justify-center mb-2`}>
              <Icon className="text-white w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold uet-navy mb-2">{cluster.title}</h4>
            <div className="text-xs font-semibold text-gray-700 mb-2">Core Research Areas:</div>
            <ul className="text-xs text-gray-700 space-y-1 mb-3">
              {cluster.core.map((item) => (
                <li key={item} className="flex items-start">
                  <Check className="text-uet-gold w-3 h-3 mr-1.5 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="text-xs text-gray-600 mt-2 pt-2 border-t">
              <strong>Industry:</strong> {cluster.industry}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { ref, isIntersecting } = useIntersectionObserver();
  const Icon = project.icon;

  return (
    <Card
      ref={ref}
      className={`card-hover transition-all duration-1000 ${
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 60}ms` }}
      data-testid={`project-card-${project.title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardContent className="p-4">
        <div className={`w-8 h-8 bg-gradient-to-br from-[var(--uet-teal)] to-[var(--uet-navy)] rounded-md flex items-center justify-center mb-2`}>
          <Icon className="text-white w-4 h-4" />
        </div>
        <h4 className="text-sm font-semibold uet-navy mb-1.5 leading-snug">{project.title}</h4>
        <p className="text-xs text-gray-600">{project.description}</p>
      </CardContent>
    </Card>
  );
}
