import { Card, CardContent } from "@/components/ui/card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Droplet, Play, Workflow } from "lucide-react";
import { useState } from "react";

export function ProjectsSection() {
  const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="section-container">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isIntersecting
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[var(--uet-navy)] via-[var(--uet-teal)] to-[var(--uet-gold)] bg-clip-text text-transparent">
            Current Research Projects
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Exploring cutting-edge solutions to real-world challenges through interdisciplinary research and innovation
          </p>
        </div>

        {/* Main Project Card */}
        <div
          className={`transition-all duration-1000 delay-200 ${
            isIntersecting
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <Card className="overflow-hidden border-2 border-[var(--uet-teal)]/20 shadow-2xl">
            <div className="bg-gradient-to-r from-[var(--uet-teal)] to-[var(--uet-navy)] p-6 sm:p-8 text-white">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm shrink-0 w-fit">
                  <Droplet className="w-8 h-8" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                    AI-Based Water Consumption and Leakage Detection
                  </h3>
                  <p className="text-white/90 mt-2 text-base sm:text-lg">
                    Smart Water Management System for Sustainable Cities
                  </p>
                </div>
              </div>
            </div>

            <CardContent className="p-8">
              {/* Video Section */}
              <div className="mb-8 max-w-3xl mx-auto">
                <div className="relative rounded-lg overflow-hidden shadow-lg bg-black aspect-video">
                  {!showVideo ? (
                    <div
                      className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--uet-teal)]/20 to-[var(--uet-navy)]/20 backdrop-blur-sm cursor-pointer group"
                      onClick={() => setShowVideo(true)}
                    >
                      <div className="bg-white/90 p-6 rounded-full shadow-2xl group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-16 h-16 text-[var(--uet-teal)] fill-current" />
                      </div>
                      <video
                        className="absolute inset-0 w-full h-full object-cover opacity-30"
                        src="/water-leakage-project.mp4"
                        muted
                      />
                    </div>
                  ) : (
                    <video
                      className="w-full h-full"
                      controls
                      autoPlay
                      src="/water-leakage-project.mp4"
                    >
                      Your browser does not support the video tag.
                    </video>
                  )}
                </div>
              </div>

              {/* Problem Statement */}
              <div className="mb-8">
                <h4 className="text-2xl font-bold text-[var(--uet-navy)] mb-4 flex items-center gap-2">
                  <span className="w-1 h-8 bg-[var(--uet-teal)] rounded"></span>
                  Problem Statement
                </h4>
                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg space-y-3">
                  <p className="text-gray-700 leading-relaxed">
                    Large volumes of water are wasted due to poor management and lack of data visibility.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    In the UAE, <strong className="text-red-700">90% of water comes from costly desalination</strong> and household consumption is nearly twice the global average.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    In Pakistan, <strong className="text-red-700">30–40% of water is lost</strong> due to outdated infrastructure.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Water authorities <strong className="text-red-700">lack real-time, location-based consumption data and centralized dashboards</strong>.
                  </p>
                  <p className="text-gray-700 leading-relaxed font-semibold">
                    As a result, leaks go undetected, decisions are reactive, and resources are inefficiently allocated.
                  </p>
                </div>
              </div>

              {/* Solution */}
              <div className="mb-8">
                <h4 className="text-2xl font-bold text-[var(--uet-navy)] mb-4 flex items-center gap-2">
                  <span className="w-1 h-8 bg-[var(--uet-gold)] rounded"></span>
                  Solution
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                  {[
                    {
                      title: "AI-Based Water Usage Prediction",
                      description: "AI predicts daily, weekly, and monthly consumption based on historical and real-time data.",
                      color: "from-[var(--uet-teal)] to-[var(--uet-navy)]",
                    },
                    {
                      title: "Leak and Anomaly Detection",
                      description: "AI analyzes water level changes, flow patterns, and consumption deltas to detect anomalies.",
                      color: "from-[var(--uet-navy)] to-[var(--uet-teal)]",
                    },
                    {
                      title: "Temperature/Weather Driven Insights",
                      description: "Correlate consumption with temperature, humidity, and seasonal patterns.",
                      color: "from-[var(--uet-teal)] to-[var(--uet-gold)]",
                    },
                    {
                      title: "Location-based Monitoring",
                      description: "Smart meters report location and status to a central system.",
                      color: "from-[var(--uet-gold)] to-[var(--uet-teal)]",
                    },
                    {
                      title: "Data-Driven Dashboard",
                      description: "Visual dashboards show trends, heatmaps, and anomalies in real time.",
                      color: "from-[var(--uet-navy)] to-[var(--uet-gold)]",
                    },
                  ].map((solution, index) => (
                    <Card
                      key={index}
                      className="border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                    >
                      <div className={`bg-gradient-to-br ${solution.color} p-4 text-white rounded-t-lg`}>
                        <h5 className="font-bold text-sm mb-2">{solution.title}</h5>
                      </div>
                      <CardContent className="p-4 bg-gradient-to-b from-gray-50 to-white">
                        <p className="text-xs text-gray-600 leading-relaxed">
                          {solution.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Workflow Diagram */}
              <div>
                <h4 className="text-2xl font-bold text-[var(--uet-navy)] mb-4 flex items-center gap-2">
                  <Workflow className="w-7 h-7 text-[var(--uet-teal)]" />
                  System Workflow
                </h4>
                <div className="rounded-lg overflow-hidden shadow-xl border-2 border-[var(--uet-teal)]/30">
                  <img
                    src="/workflow-diagram.jpeg"
                    alt="Water Leakage Detection System Workflow"
                    className="w-full h-auto"
                  />
                </div>
              </div>

              {/* Project Tags */}
              <div className="mt-8 flex flex-wrap gap-3">
                {["Artificial Intelligence", "IoT Systems", "Water Management", "Sustainability", "Smart Cities", "Predictive Analytics"].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-gradient-to-r from-[var(--uet-teal)]/10 to-[var(--uet-navy)]/10 text-[var(--uet-navy)] rounded-full text-sm font-semibold border border-[var(--uet-teal)]/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
