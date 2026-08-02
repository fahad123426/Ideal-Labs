import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero } from "@/components/landing/page-hero";
import { SectionBlock } from "@/components/landing/section-block";
import { ContentCardGrid } from "@/components/landing/content-card-grid";
import { PipelineFlow } from "@/components/landing/pipeline-flow";
import { CtaBanner } from "@/components/landing/cta-banner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  Database,
  Cpu,
  Search,
  MessageSquare,
  Shield,
  BarChart3,
  Code,
  ClipboardList,
  Heart,
  Leaf,
  FlaskConical,
  Handshake,
  GraduationCap,
  Lightbulb,
  Rocket,
  Network,
  BookOpen,
  Users,
  Building2,
  Globe,
} from "lucide-react";

const researchAreas = [
  { title: "Artificial Intelligence", description: "Machine learning, deep learning, intelligent decision-making, and applied AI systems.", icon: Brain },
  { title: "Generative and Agentic AI", description: "Generative AI, autonomous agents, multi-agent systems, RAG, and AI-assisted workflows.", icon: Cpu },
  { title: "Information Retrieval", description: "Search systems, ranking models, semantic retrieval, neural IR, and context-aware retrieval.", icon: Search },
  { title: "Natural Language Processing", description: "Computational linguistics, language understanding, multilingual systems, and semantic analysis.", icon: MessageSquare },
  { title: "Explainable and Responsible AI", description: "Transparent, trustworthy, fair, human-centred, and interpretable AI.", icon: Shield },
  { title: "Data Engineering", description: "Data collection, processing, analytics, knowledge representation, and intelligent databases.", icon: Database },
  { title: "Software Engineering", description: "Software architecture, requirements engineering, testing, deployment, and product engineering.", icon: Code },
  { title: "Software Project Management", description: "Agile development, predictive management, product planning, Scrum, and AI-assisted project management.", icon: ClipboardList },
  { title: "Digital Healthcare", description: "Preventive healthcare, chronic disease management, medical decision support, and explainable healthcare AI.", icon: Heart },
  { title: "Sustainability and Smart Systems", description: "Smart energy, climate technology, carbon intelligence, sustainability analytics, and intelligent infrastructure.", icon: Leaf },
];

const capabilities = [
  { title: "Research and Development", description: "High-quality multidisciplinary research across AI, data, engineering, and language technologies.", icon: FlaskConical },
  { title: "Academic–Industry Collaboration", description: "Bridging university research with industry requirements and real-world problem solving.", icon: Handshake },
  { title: "MSc and PhD Research Supervision", description: "Guiding graduate researchers through rigorous academic research programmes.", icon: GraduationCap },
  { title: "Industry-Oriented Final-Year Projects", description: "Connecting student projects with industry partners and real client problems.", icon: Lightbulb },
  { title: "Product Innovation and Prototyping", description: "Converting research ideas into working prototypes and validated solutions.", icon: Rocket },
  { title: "Business Incubation", description: "Supporting startups and entrepreneurs through mentoring and incubation pathways.", icon: Building2 },
  { title: "Commercialization Support", description: "Creating pathways from research to market-ready products and services.", icon: Network },
  { title: "Strategic Networking", description: "Connecting Pakistan's academic talent with GCC, UK, European, and international organizations.", icon: Globe },
  { title: "Market Development", description: "Identifying and developing market opportunities for research outputs.", icon: BarChart3 },
  { title: "Research Consultancy", description: "Expert advisory services for organizations seeking research-driven solutions.", icon: BookOpen },
  { title: "Technical Training", description: "Workshops, seminars, and training programmes for students and professionals.", icon: Users },
  { title: "Grant and Funding Proposal Support", description: "Assistance with research proposals, funding applications, and publication support.", icon: ClipboardList },
];

const featuredProjects = [
  { title: "AI-Driven Smart Energy Optimization", problem: "Inefficient energy consumption in industrial and residential systems.", solution: "AI models for real-time energy optimization and demand forecasting.", tech: "Machine Learning, IoT", stage: "Under Development" },
  { title: "Explainable AI for Multilingual Diabetes Prevention", problem: "Lack of accessible, explainable healthcare AI for diverse populations.", solution: "Multilingual explainable AI platform for diabetes risk assessment.", tech: "NLP, Explainable AI", stage: "Research" },
  { title: "Semantic Search Systems", problem: "Traditional keyword search fails to capture semantic meaning.", solution: "Neural information retrieval with semantic understanding.", tech: "Neural IR, NLP", stage: "Experimental" },
  { title: "Agentic AI Environments", problem: "Need for autonomous AI agents in complex workflow environments.", solution: "Multi-agent systems for intelligent task automation.", tech: "Agentic AI, LLMs", stage: "Proposed" },
];

const partners = [
  { name: "Helixa AI Ltd, UK", domain: "AI and intelligent systems", activity: "Collaborative research on AI-driven solutions" },
  { name: "ChemMentoria, UK", domain: "Chemistry and education", activity: "Academic collaboration and student mentoring" },
  { name: "Carbon Navigation Ltd, UK", domain: "Sustainability and carbon intelligence", activity: "Carbon and energy intelligence research" },
  { name: "SOCO Engineers", domain: "Engineering solutions", activity: "Industry-oriented project collaboration" },
  { name: "Truecrest", domain: "Technology and innovation", activity: "Research-to-product development partnerships" },
];

const pipelineSteps = [
  "Problem Identification",
  "Research",
  "Prototype",
  "Validation",
  "Industry Partnership",
  "Product Development",
  "Commercialization",
  "Social Impact",
];

const missionPoints = [
  "Conducting high-quality multidisciplinary research",
  "Developing industry-ready students",
  "Converting research into prototypes and products",
  "Supporting MSc, PhD, and Final-Year Projects",
  "Establishing national and international collaborations",
  "Supporting innovation, incubation, and entrepreneurship",
  "Creating employment and commercialization opportunities",
  "Connecting Pakistan's academic talent with GCC, UK, European, and international organizations",
];

export default function IdealLabs() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <PageHero
        logo="/IDEAL-logo.png"
        logoAlt="IDEAL Labs"
        badge="Department of Computer Science, UET Lahore"
        subtitle="Intelligence • Data • Engineering • Algorithms • Languages"
        title="Transforming Research into Real-World Impact"
        description="IDEAL Labs is a multidisciplinary research, innovation, and commercialization ecosystem connecting academic research, students, industry partners, entrepreneurs, and emerging technologies."
        buttons={[
          { label: "Explore Our Research", onClick: () => scrollTo("research-areas") },
          { label: "View Projects", onClick: () => scrollTo("projects"), variant: "outline" },
          { label: "Collaborate With Us", onClick: () => scrollTo("join"), variant: "outline" },
        ]}
      >
        <div className="hidden lg:block">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="grid grid-cols-2 gap-4">
              {["Research", "Students", "Industry", "Innovation"].map((label) => (
                <div key={label} className="bg-white/10 rounded-lg p-4 text-center">
                  <p className="font-semibold text-uet-gold">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageHero>

      {/* Leadership */}
      <SectionBlock title="Leadership" subtitle="Guiding IDEAL Labs' vision for research excellence and innovation" className="py-16 bg-gray-50">
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { role: "Founder and Director", name: "Dr. Syed Khaldoon Khurshid" },
            { role: "Co-Director", name: "Prof. Dr. Muhammad Aslam" },
            { role: "Advisor", name: "Prof. Dr. M. Usman Ghani Khan" },
          ].map((leader) => (
            <Card key={leader.name} className="text-center card-hover">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-[var(--uet-navy)] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-white w-8 h-8" />
                </div>
                <h3 className="font-bold uet-navy">{leader.name}</h3>
                <p className="text-gray-600 text-sm mt-1">{leader.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionBlock>

      {/* About */}
      <SectionBlock
        id="about"
        title="About IDEAL Labs"
        subtitle="A bridge between academia, industry, and innovation — not just a university research group"
        className="py-16 bg-white"
      >
        <div className="max-w-4xl mx-auto text-gray-600 text-lg leading-relaxed space-y-4">
          <p>
            IDEAL Labs works as a bridge between academic research, student learning, industry requirements,
            product development, entrepreneurship, commercialization, and social and economic impact.
          </p>
          <p>
            It is a broader innovation ecosystem that takes ideas from research to prototypes, partnerships,
            deployment, and market opportunities — connecting Pakistan's academic talent with international organizations.
          </p>
        </div>
      </SectionBlock>

      {/* Vision & Mission */}
      <SectionBlock title="Vision & Mission" className="py-16 bg-gray-50">
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="card-hover border-l-4 border-l-[var(--uet-gold)]">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold uet-navy mb-4">Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To build a globally connected research and innovation ecosystem that transforms academic
                knowledge into intelligent, deployable, commercially viable, and socially beneficial solutions.
              </p>
            </CardContent>
          </Card>
          <Card className="card-hover border-l-4 border-l-[var(--uet-teal)]">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold uet-navy mb-4">Mission</h3>
              <ul className="space-y-2">
                {missionPoints.map((point) => (
                  <li key={point} className="text-gray-600 text-sm flex items-start gap-2">
                    <span className="text-[var(--uet-gold)] mt-1">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </SectionBlock>

      {/* Research Areas */}
      <SectionBlock
        id="research-areas"
        title="Core Research Areas"
        subtitle="Multidisciplinary research spanning intelligence, data, engineering, algorithms, and languages"
        className="py-16 bg-white"
      >
        <ContentCardGrid items={researchAreas} columns={3} />
      </SectionBlock>

      {/* What IDEAL Labs Does */}
      <SectionBlock
        title="What IDEAL Labs Does"
        subtitle="From research to commercialization — comprehensive capabilities for innovation"
        className="py-16 bg-gray-50"
      >
        <ContentCardGrid items={capabilities} columns={3} />
      </SectionBlock>

      {/* Pipeline */}
      <SectionBlock
        title="Research-to-Product Pipeline"
        subtitle="How IDEAL Labs transforms academic research into real-world impact"
        className="py-16 bg-white"
      >
        <PipelineFlow steps={pipelineSteps} />
      </SectionBlock>

      {/* Featured Projects */}
      <SectionBlock
        id="projects"
        title="Featured Projects"
        subtitle="Research projects spanning AI, healthcare, sustainability, and intelligent systems"
        className="py-16 bg-gray-50"
      >
        <div className="grid md:grid-cols-2 gap-6">
          {featuredProjects.map((project) => (
            <Card key={project.title} className="card-hover">
              <CardContent className="p-6">
                <div className="flex flex-col gap-2 mb-3">
                  <h3 className="font-bold uet-navy text-lg leading-snug">{project.title}</h3>
                  <Badge variant="outline" className="w-fit">{project.stage}</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2"><strong>Problem:</strong> {project.problem}</p>
                <p className="text-sm text-gray-600 mb-2"><strong>Solution:</strong> {project.solution}</p>
                <p className="text-sm text-gray-500"><strong>Technology:</strong> {project.tech}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionBlock>

      {/* Student Innovation */}
      <SectionBlock
        title="Student Innovation & Funded Projects"
        subtitle="Pathways for students to engage in real-world research and commercialization"
        className="py-16 bg-white"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {[
            "Industry-oriented Final-Year Projects",
            "MSc and PhD research opportunities",
            "Student internships",
            "Industry mentoring",
            "Research publication opportunities",
            "Startup and commercialization pathways",
            "Real client problem-solving",
            "MVP development",
            "Demo and investor presentation opportunities",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 bg-gray-50 rounded-lg p-4">
              <GraduationCap className="w-5 h-5 text-[var(--uet-navy)] shrink-0" />
              <span className="text-gray-700 text-sm">{item}</span>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* Collaborations */}
      <SectionBlock
        title="Collaborations & Partnerships"
        subtitle="Working with national and international partners across research and industry"
        className="py-16 bg-gray-50"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((partner) => (
            <Card key={partner.name} className="card-hover">
              <CardContent className="p-6">
                <h3 className="font-bold uet-navy mb-2">{partner.name}</h3>
                <p className="text-sm text-gray-500 mb-1"><strong>Domain:</strong> {partner.domain}</p>
                <p className="text-sm text-gray-600">{partner.activity}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionBlock>

      {/* Events */}
      <SectionBlock
        title="Events & Activities"
        subtitle="Research seminars, workshops, demo days, and international guest talks"
        className="py-16 bg-white"
      >
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {[
            "Research Seminars", "Workshops", "FYP Talks", "Industry Sessions",
            "Demo Days", "Investor Sessions", "Training Programmes",
            "International Guest Talks", "Research Competitions", "Open Days",
            "Summer Development Programmes",
          ].map((event) => (
            <Badge key={event} variant="secondary" className="px-4 py-2 text-sm">
              {event}
            </Badge>
          ))}
        </div>
      </SectionBlock>

      {/* Join */}
      <div id="join">
        <CtaBanner
          title="Join IDEAL Labs"
          description="Whether you're a student, researcher, faculty member, industry partner, investor, or international collaborator — there's a pathway for you."
          buttons={[
            { label: "Join as a Researcher", href: "/#contact" },
            { label: "Propose a Project", href: "/#contact" },
            { label: "Become an Industry Partner", href: "/#contact" },
            { label: "Contact IDEAL Labs", href: "/#contact" },
          ]}
        />
      </div>

      <Footer />
    </div>
  );
}
