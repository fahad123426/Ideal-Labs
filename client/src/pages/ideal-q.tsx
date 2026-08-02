import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { PageHero } from "@/components/landing/page-hero";
import { SectionBlock } from "@/components/landing/section-block";
import { ContentCardGrid } from "@/components/landing/content-card-grid";
import { CtaBanner } from "@/components/landing/cta-banner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  Atom,
  Search,
  GitBranch,
  Radio,
  Layers,
  HelpCircle,
  Zap,
  Globe2,
  ShieldCheck,
  Lock,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const researchAreas = [
  {
    title: "Quantum Information Retrieval",
    description: "Quantum-inspired search, ranking, relevance, and document retrieval.",
    icon: Search,
  },
  {
    title: "Quantum-Inspired Ranking Models",
    description: "Superposition-inspired relevance, probabilistic ranking, adaptive retrieval, and semantic scoring.",
    icon: Layers,
  },
  {
    title: "Quantum Information Teleportation for Information Systems",
    description: "Future models for transferring semantic states and knowledge between intelligent systems.",
    icon: Radio,
  },
  {
    title: "Semantic State Modelling",
    description: "Representing meaning, context, uncertainty, and user intent as computational states.",
    icon: Atom,
  },
  {
    title: "Context-Aware Retrieval",
    description: "Retrieval systems that understand situation, time, purpose, and user context.",
    icon: Globe2,
  },
  {
    title: "Ambiguity-Sensitive Retrieval",
    description: "Models that identify and handle queries with multiple possible meanings.",
    icon: HelpCircle,
  },
  {
    title: "Quantum-Inspired Optimization",
    description: "Optimization of search, ranking, matching, and decision-making processes.",
    icon: Zap,
  },
  {
    title: "Federated Knowledge Retrieval",
    description: "Retrieval across distributed systems while maintaining privacy, ownership, and data sovereignty.",
    icon: GitBranch,
  },
  {
    title: "Explainable QIR",
    description: "Making quantum-inspired retrieval decisions understandable and trustworthy.",
    icon: ShieldCheck,
  },
  {
    title: "QIR Security and Verification",
    description: "Verification, trust, secure knowledge transfer, and protection against manipulated retrieval.",
    icon: Lock,
  },
];

const roadmap = [
  { phase: "1", focus: "Quantum-Inspired Classical Models", description: "Develop models using classical computers, mathematical simulations, and IR datasets." },
  { phase: "2", focus: "Hybrid AI and Quantum Models", description: "Combine neural retrieval, Generative AI, Agentic AI, and quantum-inspired algorithms." },
  { phase: "3", focus: "Quantum Circuit Verification", description: "Test selected components through Qiskit or available quantum simulation environments." },
  { phase: "4", focus: "Knowledge Transfer Systems", description: "Develop conceptual models for semantic and knowledge teleportation." },
  { phase: "5", focus: "Quantum Intelligence Ecosystem", description: "Enable trusted intelligent systems to retrieve, reason, verify, synchronize, and improve together." },
];

const flagshipProjects = [
  { title: "Quantum-Inspired Document Ranking", status: "Under development" },
  { title: "Adaptive Grover-Inspired Semantic Retrieval", status: "Experimental" },
  { title: "Context-Aware Quantum-Inspired Retrieval", status: "Simulation-based" },
  { title: "Ambiguity-Sensitive Neural Information Retrieval", status: "Proposed" },
  { title: "Quantum-Inspired Federated Information Retrieval", status: "Proposed" },
  { title: "Semantic State Modelling and Transfer", status: "Under development" },
  { title: "Explainable Quantum-Inspired Search", status: "Experimental" },
  { title: "Secure Quantum Knowledge Delivery", status: "Proposed" },
];

const longTermVision = [
  "Quantum Information Retrieval",
  "Semantic Knowledge Federation",
  "Intelligent Knowledge Delivery",
  "Quantum Information Teleportation",
  "Knowledge Teleportation Systems",
  "Quantum Knowledge Twins",
  "Quantum Knowledge Synchronization",
  "Quantum Knowledge Networks",
  "Quantum Intelligence Ecosystems",
  "Trusted and explainable future retrieval systems",
];

export default function IdealQLab() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <PageHero
        logo="/ideal-q-logo.png"
        logoAlt="IDEAL-Q Lab"
        logoClassName="w-28 h-28 mb-6 rounded-full object-contain bg-white/10 p-1"
        badge="Specialized research initiative under IDEAL Labs"
        subtitle="Intelligence, Data, Engineering, Algorithms & Languages – Quantum Cluster"
        title="Engineering the Future of Intelligent Knowledge Retrieval"
        description="IDEAL-Q Lab explores quantum-inspired and hybrid approaches for retrieving, representing, transferring, verifying, and synchronizing knowledge in future intelligent information systems."
        gradientClass="bg-gradient-to-br from-[hsl(220,55%,18%)] via-[var(--uet-navy)] to-[hsl(240,45%,22%)]"
        buttons={[
          { label: "Explore Quantum Information Retrieval", onClick: () => scrollTo("research-areas") },
          { label: "View Research Projects", onClick: () => scrollTo("projects"), variant: "outline" },
          { label: "Join IDEAL-Q Lab", onClick: () => scrollTo("join"), variant: "outline" },
        ]}
      >
        <div className="hidden lg:block">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/15">
            <p className="text-uet-gold font-semibold mb-4 text-center">Quantum Information Retrieval Research Initiative</p>
            <div className="grid grid-cols-3 gap-3 text-center text-sm">
              {["Semantic States", "Knowledge Networks", "Retrieval Pathways"].map((label) => (
                <div key={label} className="bg-white/10 rounded-lg p-3">
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageHero>

      <SectionBlock
        id="about"
        title="About IDEAL-Q Lab"
        subtitle="Software and intelligence layer research — not quantum hardware manufacturing"
        className="py-16 bg-white"
      >
        <div className="max-w-4xl mx-auto text-gray-600 text-lg leading-relaxed space-y-4">
          <p>
            IDEAL-Q Lab studies how ideas inspired by quantum computing can improve the way computers search, rank,
            understand, transfer, and synchronize information. The focus is mathematical models, quantum-inspired
            algorithms, simulations, hybrid systems, Python-based experimentation, IR benchmarks, and Qiskit-based
            verification where appropriate.
          </p>
          <p className="text-sm text-gray-500">
            A specialized cluster under{" "}
            <Link href="/ideal-labs" className="text-[var(--uet-navy)] font-medium hover:underline">
              IDEAL Labs
            </Link>
            , UET Lahore.
          </p>
        </div>
      </SectionBlock>

      <SectionBlock title="What, Why, and How" subtitle="Quantum Information Retrieval explained simply" className="py-16 bg-gray-50">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: "What?",
              body: "Quantum Information Retrieval uses quantum concepts and mathematical ideas to improve search, ranking, semantic understanding, and knowledge delivery.",
            },
            {
              title: "Why?",
              body: "Traditional systems may struggle with ambiguity, context, uncertainty, multiple meanings, and rapidly changing information.",
            },
            {
              title: "How?",
              body: "IDEAL-Q Lab develops quantum-inspired ranking models, semantic state representations, retrieval algorithms, simulations, datasets, and future knowledge-transfer frameworks.",
            },
          ].map((item) => (
            <Card key={item.title} className="card-hover border-t-4 border-t-[var(--uet-gold)]">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold uet-navy mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock title="Vision & Long-Term Direction" className="py-16 bg-white">
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="card-hover border-l-4 border-l-[var(--uet-gold)]">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold uet-navy mb-4">Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To pioneer software-based Quantum Information Retrieval systems capable of understanding, retrieving,
                transferring, synchronizing, and delivering meaningful knowledge intelligently for humanity.
              </p>
            </CardContent>
          </Card>
          <Card className="card-hover border-l-4 border-l-[var(--uet-teal)]">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold uet-navy mb-4">Long-Term Research Vision</h3>
              <p className="text-gray-500 text-xs mb-3">Research directions and conceptual frameworks — not established commercial quantum products.</p>
              <ul className="space-y-1 max-h-64 overflow-y-auto">
                {longTermVision.map((item) => (
                  <li key={item} className="text-gray-600 text-sm flex gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--uet-teal)] shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </SectionBlock>

      <SectionBlock
        id="research-areas"
        title="Core Research Areas"
        subtitle="Quantum-inspired information retrieval and intelligent knowledge systems"
        className="py-16 bg-gray-50"
      >
        <ContentCardGrid items={researchAreas} columns={3} />
      </SectionBlock>

      <SectionBlock title="Research Roadmap" className="py-16 bg-white">
        <div className="overflow-x-auto max-w-5xl mx-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--uet-navy)] text-white">
                <th className="p-3 font-semibold">Phase</th>
                <th className="p-3 font-semibold">Focus</th>
                <th className="p-3 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              {roadmap.map((row) => (
                <tr key={row.phase} className="border-b border-gray-200 even:bg-gray-50">
                  <td className="p-3 font-medium uet-navy">{row.phase}</td>
                  <td className="p-3 text-gray-800">{row.focus}</td>
                  <td className="p-3 text-gray-600 text-sm">{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionBlock>

      <SectionBlock
        id="projects"
        title="Flagship Research Projects"
        subtitle="Simulation-based and experimental QIR research"
        className="py-16 bg-gray-50"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {flagshipProjects.map((project) => (
            <Card key={project.title} className="card-hover">
              <CardContent className="p-5">
                <div className="flex flex-col gap-2 mb-2">
                  <h3 className="font-semibold uet-navy text-sm leading-snug">{project.title}</h3>
                  <Badge variant="outline" className="text-xs w-fit">
                    {project.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock title="Research Assets" subtitle="Datasets, algorithms, and tools" className="py-16 bg-white">
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-3">
                <h3 className="font-bold uet-navy leading-snug">QISRD Dataset</h3>
                <Badge variant="secondary" className="w-fit">Under development</Badge>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Quantum-Inspired Semantic Retrieval Dataset — 398 queries, 206 documents, 3,980 retained query-document
                records with relevance judgements, semantic similarity scores, target-state labels, and oracle assignments.
              </p>
            </CardContent>
          </Card>
          <Card className="card-hover">
            <CardContent className="p-6">
              <h3 className="font-bold uet-navy mb-3">Algorithms, Frameworks & Tools</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>Adaptive Grover-inspired retrieval, similarity-based target selection, adaptive stopping</li>
                <li>Python, IR frameworks, ML libraries, Qiskit, simulation environments, benchmark datasets</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </SectionBlock>

      <SectionBlock
        title="Quantum for Kids"
        subtitle="Teaching complex QIR ideas through stories and visuals"
        className="py-16 bg-gradient-to-b from-[hsl(220,55%,18%)] to-[var(--uet-navy)]"
        dark
      >
        <div className="max-w-3xl mx-auto text-center text-gray-200 space-y-4">
          <p>
            Featuring <strong className="text-uet-gold">Quanta</strong> — episodes explain Quantum Information Retrieval,
            semantic teleportation, and future intelligent knowledge systems for children, students, teachers, and the public.
          </p>
          <p className="text-sm text-gray-400">
            From Episode 71 onward: QIR, quantum information teleportation, knowledge teleportation networks, and future knowledge systems.
          </p>
        </div>
      </SectionBlock>

      <SectionBlock title="Research Opportunities" className="py-16 bg-gray-50">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {[
            "MSc and PhD researchers",
            "Research interns and FYP students",
            "Quantum developers and AI/IR researchers",
            "International collaborators and GCC quantum initiatives",
            "Industry research partners and funding agencies",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 bg-white rounded-lg p-4 shadow-sm">
              <GraduationCap className="w-5 h-5 text-[var(--uet-navy)] shrink-0" />
              <span className="text-gray-700 text-sm">{item}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-500 text-sm mt-8 max-w-2xl mx-auto">
          Recommended skills: Python, Information Retrieval, AI/ML/NLP, mathematical modelling, research writing,
          quantum-inspired computing, and Qiskit (or willingness to learn).
        </p>
      </SectionBlock>

      <SectionBlock title="Collaborate With IDEAL-Q Lab" className="py-16 bg-white">
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto mb-6">
          {[
            "Quantum laboratories",
            "Universities & GCC research centres",
            "IR and AI research groups",
            "Funding organizations",
            "Software & quantum platform providers",
          ].map((tag) => (
            <Badge key={tag} variant="secondary" className="px-4 py-2">
              {tag}
            </Badge>
          ))}
        </div>
        <p className="text-center text-gray-600 max-w-2xl mx-auto">
          Let us build the software intelligence layer of future quantum knowledge systems together.
        </p>
      </SectionBlock>

      <SectionBlock title="Research Disclaimer" className="py-12 bg-gray-100">
        <p className="max-w-4xl mx-auto text-gray-600 text-sm leading-relaxed text-center">
          IDEAL-Q Lab primarily works on quantum-inspired algorithms, mathematical models, simulations, hybrid information
          systems, and software-based Quantum Information Retrieval. Future-oriented concepts such as knowledge
          teleportation and quantum knowledge ecosystems are conceptual research frameworks and should not be represented
          as established quantum hardware technologies.
        </p>
      </SectionBlock>

      <div id="join">
        <CtaBanner
          title="Join IDEAL-Q Lab"
          description="Researchers, students, and international partners welcome."
          buttons={[
            { label: "Contact IDEAL Labs", href: "/#contact" },
            { label: "Explore IDEAL Labs", href: "/ideal-labs" },
          ]}
        />
      </div>

      <Footer />
    </div>
  );
}
